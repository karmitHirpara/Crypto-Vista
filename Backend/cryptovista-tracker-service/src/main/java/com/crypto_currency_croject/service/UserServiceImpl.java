package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.TwoFactorAuth;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Verification_Type;
import com.crypto_currency_croject.repo.UserRepo;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

import static com.crypto_currency_croject.confing.JwtProvider.getEmailFromToken;
import static com.crypto_currency_croject.utils.OtpUtils.generateOtp;

@Service
public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private EmailService emailService;

    @Override
    public User findUserByJwt(String jwt) {
        String email = getEmailFromToken(jwt);
        User user = findUserByEmail(email);
        return user;
    }

    @Override
    public User findUserByEmail(String email) {
        Optional<User> user = userRepo.findByEmail(email);
        return user.orElse(null);
    }

    @Override
    public User findUserById(Long userId) {
        return userRepo.findById(userId).get();
    }

    @Override
    public User enableTwoFactorAuth(Verification_Type verificationType, String sendTo, User user) {
        TwoFactorAuth twoFactorAuth = new TwoFactorAuth();
        twoFactorAuth.setEnable(true);
        twoFactorAuth.setSendTo(verificationType);
        user.setTwoFactorAuth(twoFactorAuth);

        return userRepo.save(user);
    }


    @Override
    public String updatePassword(User user, String newPassword) {

        if (passwordEncoder.matches(newPassword, user.getPassword())) {
            throw new RuntimeException("password already used!");
        }
        String newPass = passwordEncoder.encode(newPassword);
        user.setPassword(newPass);
        userRepo.save(user);
        return newPass;

    }

    @Override
    public void addUser(User user) {
        userRepo.save(user);
    }

    @Override
    public List<User> getAll() {
        return userRepo.findAll();
    }

    @Override
    public String sendEmailvalidationOTP(String email) throws Exception {
        String otp = generateOtp();
        emailService.sendEmailValidationOTP(email, otp);
        return otp;
    }

    @Override
    @Transactional
    public void deleteUser(String email) {
        userRepo.deleteByEmail(email);
    }

}

// .chatbot-container {
//    position: relative;
//    display: flex;
//    justify-content: center;
//    align-items: center;
//    height: 100vh; /* Adjust as needed */
//}
//
//  .chatbot {
//    background-color: white;
//    padding: 20px;
//    border-radius: 10px;
//    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
//}
//
//  .chatbot-container::before {
//    content: '';
//    position: absolute;
//    top: 0;
//    left: 0;
//    width: 100%;
//    height: 100%;
//    background-color: rgba(0, 0, 0, 0.5); /* Adjust opacity as needed */
//    backdrop-filter: blur(5px); /* Adjust blur intensity as needed */
//}
//
//  .largeShadow {
//    z-index: 100;
//    position: relative;
//    box-shadow: 0 0 300 rgba(157, 0, 255, 0.5);
//}



