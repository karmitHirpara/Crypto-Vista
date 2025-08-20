package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.Wallet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WalletRepo extends JpaRepository<Wallet, Long> {

    Wallet findByUserId(Long userId);

}
