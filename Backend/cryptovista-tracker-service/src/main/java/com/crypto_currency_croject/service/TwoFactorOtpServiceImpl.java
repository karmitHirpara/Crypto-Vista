package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.TwoFactorOtp;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.repo.TwoFactorOtpRepo;
import org.hibernate.annotations.NotFound;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class TwoFactorOtpServiceImpl implements TwoFactorOtpService {

    @Autowired
    private TwoFactorOtpRepo twoFactorOtpRepo;

    @Override
    public TwoFactorOtp createTwoFactorOtp(User user, String jwt, String otp) {
        UUID uuid = UUID.randomUUID();
        String id = uuid.toString();

        TwoFactorOtp twoFactorOtp = new TwoFactorOtp();
        twoFactorOtp.setOtp(otp);
        twoFactorOtp.setUser(user);
        twoFactorOtp.setJwt(jwt);
        twoFactorOtp.setId(id);
        return twoFactorOtpRepo.save(twoFactorOtp);
    }

    @Override
    public TwoFactorOtp findByUser(Long userId) {
        return twoFactorOtpRepo.findByUserId(userId);
    }

    @Override
    public TwoFactorOtp findById(String id) {
        return twoFactorOtpRepo.findById(id).orElse(null);
    }

    @Override
    public boolean verifyTwoFactorOtp(TwoFactorOtp twoFactorOtp, String otp) {
        return twoFactorOtp.getOtp().equalsIgnoreCase(otp);
    }

    @Override
    public void deleteTwoFactorOtp(TwoFactorOtp twoFactorOtp) {
        twoFactorOtpRepo.delete(twoFactorOtp);
    }
}
