package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.TwoFactorOtp;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.request.UserReq;
import com.crypto_currency_croject.response.AuthRes;
import com.crypto_currency_croject.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.List;


import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;
import static com.crypto_currency_croject.confing.JwtProvider.genetateToken;
import static com.crypto_currency_croject.confing.JwtProvider.getEmailFromToken;
import static com.crypto_currency_croject.utils.OtpUtils.generateOtp;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private CustomerUserDetailsService customerUserDetailsService;

    @Autowired
    private TwoFactorOtpService twoFactorOtpService;

    @Autowired
    private EmailService emailService;

    @Autowired
    private WatchListService watchListService;

    @Autowired
    private WalletService walletService;

    @PostMapping("/signup")
    private ResponseEntity<?> register(@RequestBody UserReq userReq) throws Exception{

        if(userService.findUserByEmail(userReq.getEmail())!=null) {
            AuthRes res = new AuthRes();
            res.setMessage("email is already is used!");
            throw new RuntimeException("email is already is used!");
        }

        User user = new User();
        user.setFName(userReq.getFName());
        user.setLName(userReq.getLName());
        user.setEmail(userReq.getEmail());
        user.setPassword(passwordEncoder.encode(userReq.getPassword()));
        userService.addUser(user);
        watchListService.createWatchList(user);

        //add by mee
        walletService.getUserWallet(user);

        Authentication auth = new UsernamePasswordAuthenticationToken(
                user.getEmail(),
                user.getPassword());
        SecurityContextHolder.getContext().setAuthentication(auth);
        String jwt = genetateToken(auth);
//        System.out.println(jwt );
        AuthRes res = new AuthRes();
        res.setJwt(jwt);
        res.setStatus(true);
        res.setMessage("register success");

        return new ResponseEntity<>(res, HttpStatus.CREATED);
    }

    @PostMapping("/signin")
    private ResponseEntity<?> login(@RequestBody UserReq userReq){
        String userName = userReq.getEmail();
        String pass = userReq.getPassword();

        User authUser = userService.findUserByEmail(userName);
        if(authUser==null){
            throw new RuntimeException("user has no account please signup");
        }

        try {
            Authentication auth = authentication(userName, pass);
            SecurityContextHolder.getContext().setAuthentication(auth);
            String jwt = genetateToken(auth);

            if (authUser.getTwoFactorAuth().isEnable()) {
                AuthRes res = new AuthRes();
                res.setMessage("Two Factor Auth is Enabled");
                res.setTwoFactorAuthEnabled(true);
                String otp = generateOtp();

                TwoFactorOtp oldTwoFactorOtp = twoFactorOtpService.findByUser(authUser.getId());
                if (oldTwoFactorOtp != null) {
                    twoFactorOtpService.deleteTwoFactorOtp(oldTwoFactorOtp);
                }
                TwoFactorOtp newTwoFactorOtp = twoFactorOtpService.createTwoFactorOtp(authUser, jwt, otp);
                res.setSession(newTwoFactorOtp.getId());

//            emailService.sendVerificationOTPEmail(userName, otp);
                return new ResponseEntity<>(res, HttpStatus.ACCEPTED);
            }
            AuthRes res = new AuthRes();
            res.setTwoFactorAuthEnabled(false);
            res.setJwt(jwt);
            res.setStatus(true);
            res.setMessage("login success");
            return new ResponseEntity<>(res, HttpStatus.CREATED);
        }catch (Exception e){
            throw new RuntimeException("Unauthorized Access");
        }

    }

    @PostMapping("/signin-via-google")
    public ResponseEntity<?> registerWithGoogle(@RequestParam("email") String email) throws Exception {
        User authUser = userService.findUserByEmail(email);

        if(authUser == null){
            throw new RuntimeException("user has not an account");
        }
        Authentication auth = authenticationWithGoogle(authUser.getEmail());
        SecurityContextHolder.getContext().setAuthentication(auth);
        String jwt = genetateToken(auth);

        if(authUser.getTwoFactorAuth().isEnable()){
            AuthRes res = new AuthRes();
            res.setJwt(jwt);
            res.setMessage("Two Factor Auth is Enabled");
            res.setTwoFactorAuthEnabled(true);
            String otp = generateOtp();

            TwoFactorOtp oldTwoFactorOtp = twoFactorOtpService.findByUser(authUser.getId());
            if(oldTwoFactorOtp != null){
                twoFactorOtpService.deleteTwoFactorOtp(oldTwoFactorOtp);
            }
            TwoFactorOtp newTwoFactorOtp = twoFactorOtpService.createTwoFactorOtp(authUser, jwt, otp);
            res.setSession(newTwoFactorOtp.getId());

            emailService.sendVerificationOTPEmail(authUser.getEmail(), otp);
            return new ResponseEntity<>(res, HttpStatus.ACCEPTED);
        }
        AuthRes res = new AuthRes();
        res.setJwt(jwt);
        res.setStatus(true);
        res.setMessage("login success");
        return new ResponseEntity<>(res, HttpStatus.CREATED);
    }



    @GetMapping("/all")
    private  ResponseEntity<?> getAll(){
        List<User> users = userService.getAll();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    @GetMapping("/get")
    private  ResponseEntity<?> getAll(@RequestHeader(JWT_HEADER) String jwt) throws Exception {
        String email = getEmailFromToken(jwt);
        User user = userService.findUserByEmail(email);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    private Authentication authenticationWithGoogle(String email) {
        UserDetails userDetails = customerUserDetailsService.loadUserByUsername(email);

        if(userDetails==null) throw new BadCredentialsException("user not Found");
        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());
    }
    private Authentication authentication(String userName, String rowpassword){
        UserDetails userDetails = customerUserDetailsService.loadUserByUsername(userName);

        if(userDetails==null) throw new BadCredentialsException("user not Found");
//        System.out.println(userDetails.getPassword());
//        System.out.println(passwordEncoder.matches(rowpassword, userDetails.getPassword()));
        if (!passwordEncoder.matches(rowpassword, userDetails.getPassword())) throw new BadCredentialsException("invalid password");
        return new UsernamePasswordAuthenticationToken(userDetails, null, userDetails.getAuthorities());

    }

    public ResponseEntity<?> verifySignInOtp(@PathVariable("otp") String otp, @RequestParam String id) throws Exception {
        TwoFactorOtp twoFactorOtp = twoFactorOtpService.findById(id);

        if(!twoFactorOtpService.verifyTwoFactorOtp(twoFactorOtp, otp))
            throw new Exception("invalid otp");

        AuthRes res= new AuthRes();
        res.setMessage("Two Factor authentication is verified");
        res.setTwoFactorAuthEnabled(true);
        res.setJwt(twoFactorOtp.getJwt());
        return new ResponseEntity<>(res, HttpStatus.OK);
    }

    @GetMapping("/email/otp")
    public ResponseEntity<?> signupValidationOTP(@RequestParam("email") String email) throws Exception {
        System.out.println("check");
        String otp = userService.sendEmailvalidationOTP(email);
        System.out.println(otp);
        return new ResponseEntity<>(otp, HttpStatus.OK);
    }


//    @DeleteMapping("/delete")
//    public String deleteUser(@RequestParam("email") String email){
//        userService.deleteUser(email);
//        return "success";
//    }
}
