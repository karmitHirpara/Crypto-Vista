package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.confing.JwtConstant;
import com.crypto_currency_croject.model.ForgotPasswordToken;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.VerificationCode;
import com.crypto_currency_croject.model.Verification_Type;
import com.crypto_currency_croject.request.RequestPasswordReq;
import com.crypto_currency_croject.response.AuthRes;
import com.crypto_currency_croject.service.*;
import com.crypto_currency_croject.utils.OtpUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.time.LocalDateTime;
import java.util.UUID;

import static com.crypto_currency_croject.confing.JwtProvider.genetateToken;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private CustomerUserDetailsService customerUserDetailsService;

    @Autowired
    private VerificationCodeService verificationCodeService;

    @Autowired
    private ForgotPasswordService forgotPasswordService;

    @Autowired
    private BCryptPasswordEncoder encoder;

    @GetMapping("/profile")
    public ResponseEntity<User> getUser(@RequestHeader(JwtConstant.JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);;
        return new ResponseEntity(user, HttpStatus.OK);
    }

    @GetMapping("/update-profile")
    public ResponseEntity<?> updateName(@RequestHeader(JwtConstant.JWT_HEADER) String jwt, @RequestParam String fName, @RequestParam String lName) throws Exception {
        if(jwt == null  || fName == null || lName == null || jwt.isEmpty() || fName.isEmpty() || lName.isEmpty()){
            throw new RuntimeException("not valid to updateProfile");
        }
        User user = userService.findUserByJwt(jwt);

        user.setFName(fName);
        user.setLName(lName);
        userService.addUser(user);

        return new ResponseEntity("update success", HttpStatus.OK);
    }

    @PostMapping("/verification/send-otp")
    public ResponseEntity<String> sendOtp(@RequestHeader(JwtConstant.JWT_HEADER) String jwt)throws Exception {
        User user = userService.findUserByJwt(jwt);
        VerificationCode verificationCode = verificationCodeService.getVarificationCodeByUser(user.getId());

        if(verificationCode==null) {
            verificationCode = verificationCodeService.sendVarificationCode(Verification_Type.EMAIL, user);
        }
        if(Verification_Type.EMAIL.equals(Verification_Type.EMAIL)){
            emailService.sendVerificationOTPEmail(user.getEmail(), verificationCode.getOtp());
        }
        System.out.println(verificationCode.getOtp());
        return new ResponseEntity("otp send success", HttpStatus.OK);
    }

    @PatchMapping("/enable-2-factor/send-otp/{otp}")
    public ResponseEntity<User> enableTwoFactorAuth(@RequestHeader(JwtConstant.JWT_HEADER) String jwt
    , @PathVariable("otp") String otp) throws Exception {
        User user = userService.findUserByJwt(jwt);
        VerificationCode verificationCode = verificationCodeService.getVarificationCodeByUser(user.getId());

        String sendTo = verificationCode.getVerificationType().equals(Verification_Type.EMAIL) ?
                verificationCode.getUser().getEmail() : verificationCode.getMobile();

        boolean isVerified = verificationCode.getOtp().equals(otp);
        if(isVerified){
            user = userService.enableTwoFactorAuth(verificationCode.getVerificationType(), sendTo, user);
            verificationCodeService.deleteVerification(verificationCode);
            return new ResponseEntity<>(user, HttpStatus.OK);
        }

        throw new RuntimeException("wrong otp...");
    }

    @PostMapping("/reset-password/send-otp")
    public ResponseEntity<?> sendForgotPasswordOtp(@RequestParam("email") String email) throws Exception {
        User user = userService.findUserByEmail(email);

        String otp = OtpUtils.generateOtp();
        UUID uuid = UUID.randomUUID();

        ForgotPasswordToken token;

        if (!forgotPasswordService.existsUser(user.getId())) {
            token = forgotPasswordService.createToken(user, otp, uuid.toString());
            System.out.println("forgot password otp " + otp);
        } else {
            token = forgotPasswordService.findByUser(user.getId());

            if (token != null) {
                if (token.getOtpExpiry().isAfter(LocalDateTime.now())) {
                    return ResponseEntity.ok(new AuthRes(token.getId(), "OTP already sent. Please wait."));
                }

                if (token.getAttempt() == 0) {
                    Duration remainingBlockTime = Duration.between(LocalDateTime.now(), token.getOtpExpiry());
                    long minutesLeft = remainingBlockTime.toMinutes();
                    if (minutesLeft > 0) {
                        throw new RuntimeException("Too many failed attempts. Try again after " + minutesLeft + " minutes.");
                    } else {
                        token = forgotPasswordService.createToken(user, otp, uuid.toString());
                    }
                }
            }
        }

        AuthRes res = new AuthRes();
        res.setMessage("Password reset OTP sent successfully.");
        res.setSession(token.getId());
        return ResponseEntity.ok(res);
    }

    @PatchMapping("/reset-password/verify-otp")
    public ResponseEntity<AuthRes> resetPassword(@RequestBody RequestPasswordReq req, @RequestParam("id") String id) throws Exception {
        User user = userService.findUserByEmail(req.getEmail());
        ForgotPasswordToken token = forgotPasswordService.findBySessionId(id);

        if (token == null) {
            throw new RuntimeException("Invalid reset password request.");
        }

        // Check if OTP is expired
        if (token.getOtpExpiry().isBefore(LocalDateTime.now())) {
            forgotPasswordService.deleteToken(token.getId());
            throw new RuntimeException("OTP has expired. Please request a new one.");
        }

        // Check attempt count before OTP verification
        if (token.getAttempt() <= 0) {
            Duration remainingTime = Duration.between(LocalDateTime.now(), token.getOtpExpiry());
            throw new RuntimeException("Too many failed attempts. Try again after " + remainingTime.toMinutes() + " minutes.");
        }

        boolean isVerified = encoder.matches(req.getPin(), token.getOtp());
        if (isVerified) {
//            token.setAttempt(token.getAttempt()-1); // Reset attempts on success
//            forgotPasswordService.save(token);

            userService.updatePassword(user, req.getPassword());

            Authentication auth = authentication(user.getEmail(), req.getPassword());
            SecurityContextHolder.getContext().setAuthentication(auth);
            String jwt = genetateToken(auth);
            forgotPasswordService.deleteToken(token.getId());

            AuthRes res = new AuthRes();
            res.setJwt(jwt);
            res.setMessage("Password updated successfully.");
            return ResponseEntity.ok(res);
        }

        // Increment attempt count on failure
        token.setAttempt(token.getAttempt() - 1);
        forgotPasswordService.save(token);

        return ResponseEntity.badRequest().body(new AuthRes(null, "Incorrect OTP. Attempts left: " + token.getAttempt()));
    }

    private Authentication authentication(String userName, String rowpassword){
        UserDetails userDetails = customerUserDetailsService.loadUserByUsername(userName);

        if(userDetails==null) throw new BadCredentialsException("user not Found");
        if (!passwordEncoder.matches(rowpassword, userDetails.getPassword())) throw new BadCredentialsException("invalid password");
        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

    }
}
