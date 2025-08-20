package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.PaymentDetails;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PaymentDetailsRepo extends JpaRepository<PaymentDetails, Long> {

    @Query(value = "select * FROM payment_details WHERE user_id = :id", nativeQuery = true)
    Optional<PaymentDetails> findByUserId(@Param("id") Long id);


    @Query(value = "SELECT CASE WHEN COUNT(*) > 0 THEN true ELSE false END FROM payment_details WHERE user_id = :id", nativeQuery = true)
    boolean existsByUserId(@Param("id") Long id);
}
