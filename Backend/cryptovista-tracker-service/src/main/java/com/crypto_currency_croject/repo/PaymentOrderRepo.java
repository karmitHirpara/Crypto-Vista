package com.crypto_currency_croject.repo;

import com.crypto_currency_croject.model.PaymentOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PaymentOrderRepo  extends JpaRepository<PaymentOrder, Long> {
}
