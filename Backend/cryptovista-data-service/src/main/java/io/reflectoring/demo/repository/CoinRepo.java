package io.reflectoring.demo.repository;

import io.reflectoring.demo.model.Coin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CoinRepo extends JpaRepository<Coin, String> {
}


