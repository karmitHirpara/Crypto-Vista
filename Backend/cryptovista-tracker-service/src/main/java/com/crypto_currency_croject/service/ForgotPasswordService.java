package com.crypto_currency_croject.service;


import com.crypto_currency_croject.model.ForgotPasswordToken;
import com.crypto_currency_croject.model.User;

public interface ForgotPasswordService {

    ForgotPasswordToken createToken(User user, String otp, String id);

    ForgotPasswordToken findBySessionId(String id);

    ForgotPasswordToken findByUser(Long userId);

    void deleteToken(String forgotPasswordTokenId);

    void save(ForgotPasswordToken token);

    boolean existsUser(Long userId);
}
