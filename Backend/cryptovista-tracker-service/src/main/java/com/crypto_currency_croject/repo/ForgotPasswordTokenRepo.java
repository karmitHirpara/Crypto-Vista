package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.ForgotPasswordToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ForgotPasswordTokenRepo extends JpaRepository<ForgotPasswordToken, String> {

    @Query(value = "select * from forgot_password_token where user_id = :userId", nativeQuery = true)
    Optional<ForgotPasswordToken> findByUserId(@Param("userId")Long userId);

}
