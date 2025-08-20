package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.VerificationCode;
import com.crypto_currency_croject.model.Verification_Type;
import com.crypto_currency_croject.repo.VerificationCodeRepo;
import com.crypto_currency_croject.utils.OtpUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class VerificationCodeServiceImpl implements VerificationCodeService{

    @Autowired
    private VerificationCodeRepo verificationCodeRepo;

    @Override
    public VerificationCode sendVarificationCode(Verification_Type verificationType, User user) {
        VerificationCode verificationCode1 = new VerificationCode();
        verificationCode1.setOtp(OtpUtils.generateOtp());
        verificationCode1.setVerificationType(verificationType);
        verificationCode1.setUser(user);
        return verificationCodeRepo.save(verificationCode1);
    }

    @Override
    public VerificationCode getVarificationCodeById(Long id) {
        return verificationCodeRepo.findById(id).orElseThrow(()->new NoSuchElementException("Verification code is not found"));
    }

    @Override
    public VerificationCode getVarificationCodeByUser(Long userId) {
        VerificationCode verificationCode = verificationCodeRepo.findAll().stream()
                .filter(code -> code.getUser().getId() == userId)
                .findAny().orElse(null);
        return verificationCode;
    }

    @Override
    public void deleteVerification(VerificationCode verificationCode) {
        verificationCodeRepo.delete(verificationCode);
    }
}
