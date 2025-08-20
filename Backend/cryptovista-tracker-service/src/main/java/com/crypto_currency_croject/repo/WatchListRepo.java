package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.WatchList;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface WatchListRepo extends JpaRepository<WatchList, Long> {

    WatchList findByUserId(Long userId);
}
