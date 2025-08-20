package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepo extends JpaRepository<User, Long> {


    Optional<User> findByEmail(String email);

    @Query(value = "delete form user where email = :e", nativeQuery = true)
    void deleteByEmail(@Param("e") String email);
}
