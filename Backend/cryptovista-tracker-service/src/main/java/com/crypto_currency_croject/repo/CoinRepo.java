package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.Coin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CoinRepo extends JpaRepository<Coin, String> {
}
