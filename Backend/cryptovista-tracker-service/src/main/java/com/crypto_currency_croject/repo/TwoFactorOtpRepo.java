package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.TwoFactorOtp;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TwoFactorOtpRepo extends JpaRepository<TwoFactorOtp, String> {

    TwoFactorOtp findByUserId(Long userId);
}
