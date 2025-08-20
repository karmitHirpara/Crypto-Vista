package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.Asset;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssetRepo extends JpaRepository<Asset, Long> {

    List<Asset> findByUserId(Long userId);

    @Query(value = "SELECT * FROM Asset WHERE user_id = :userId AND coin_id = :coinId", nativeQuery = true)
    Asset findByUserIdAndcoinId(@Param("userId") Long userId, @Param("coinId") String coinId);

}
