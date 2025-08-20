package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.VerificationCode;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VerificationCodeRepo extends JpaRepository<VerificationCode, Long> {

        VerificationCode findByUserId(Long userId);
}
