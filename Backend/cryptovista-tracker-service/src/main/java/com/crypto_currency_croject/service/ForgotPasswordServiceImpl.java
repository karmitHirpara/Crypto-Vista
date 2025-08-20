package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.ForgotPasswordToken;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Verification_Type;
import com.crypto_currency_croject.repo.ForgotPasswordTokenRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.Optional;

import static com.crypto_currency_croject.utils.DateTimeFormater.formateDateTime;

@Service
public class ForgotPasswordServiceImpl implements ForgotPasswordService {

    @Autowired
    private ForgotPasswordTokenRepo forgotPasswordTokenRepo;

    @Autowired
    private BCryptPasswordEncoder encoder;

    private final static int forgotPasswordAtempt = 3;

    private final static int forgotPasswordExpiry = 5;

@Override
public ForgotPasswordToken createToken(User user, String otp, String id) {
    ForgotPasswordToken token = new ForgotPasswordToken();

    token.setId(id);
    token.setUser(user);

    String hashedOtp = encoder.encode(otp);
    token.setOtp(hashedOtp);

    token.setAttempt(forgotPasswordAtempt);
    LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(forgotPasswordExpiry);
    token.setOtpExpiry(expiryTime);

    return forgotPasswordTokenRepo.save(token);
}

    @Override
    public ForgotPasswordToken findByUser(Long userId) {
        Optional<ForgotPasswordToken> optionalToken = forgotPasswordTokenRepo.findByUserId(userId);

        if (!optionalToken.isPresent()) {
            throw new RuntimeException("User not found or OTP expired");
        }

        ForgotPasswordToken token = optionalToken.get();

        forgotPasswordTokenRepo.save(token);

        return token;
    }

    public boolean verifyOtp(String userInputOtp, String storedOtpHash) {
        return encoder.matches(userInputOtp, storedOtpHash);
    }
    @Override
    public ForgotPasswordToken findBySessionId(String id) {
        return forgotPasswordTokenRepo.findById(id).orElse(null);
    }



    @Override
    @Modifying
    @Transactional
    public void deleteToken(String forgotPasswordTokenId) {
        forgotPasswordTokenRepo.deleteById(forgotPasswordTokenId);
    }

    @Override
    public void save(ForgotPasswordToken token) {
        forgotPasswordTokenRepo.save(token);
    }

    @Override
    public boolean existsUser(Long userId) {
        Optional<ForgotPasswordToken> ans = forgotPasswordTokenRepo.findByUserId(userId);
        return ans.isPresent();
    }
}
