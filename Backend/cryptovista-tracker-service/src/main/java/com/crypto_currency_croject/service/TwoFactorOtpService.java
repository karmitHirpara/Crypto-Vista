package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.TwoFactorOtp;
import com.crypto_currency_croject.model.User;

public interface TwoFactorOtpService {


    TwoFactorOtp createTwoFactorOtp(User user, String jwt, String otp);

    TwoFactorOtp findByUser(Long userId);

    TwoFactorOtp findById(String id);

    boolean verifyTwoFactorOtp(TwoFactorOtp twoFactorOtp, String otp);

    void deleteTwoFactorOtp(TwoFactorOtp twoFactorOtp);




}
