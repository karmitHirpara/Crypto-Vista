package com.crypto_currency_croject.service;


import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.VerificationCode;
import com.crypto_currency_croject.model.Verification_Type;

public interface VerificationCodeService {

    VerificationCode sendVarificationCode(Verification_Type verificationType, User user);

    VerificationCode getVarificationCodeById(Long id);

    VerificationCode getVarificationCodeByUser(Long userId);

    void deleteVerification(VerificationCode verificationCode);

}
