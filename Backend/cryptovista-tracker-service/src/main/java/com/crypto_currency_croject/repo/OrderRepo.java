package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepo extends JpaRepository<Order, Long> {

    List<Order> findByUserId(Long userId);

    @Query(value = "select * from orders where id = :id", nativeQuery = true)
    Optional<Order> orderGetById(@Param("id")Long orderId);
}
