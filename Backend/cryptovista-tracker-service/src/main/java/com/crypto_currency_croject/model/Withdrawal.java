package com.crypto_currency_croject.model;


import lombok.Data;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Data
public class Withdrawal {

    @Id
    @GeneratedValue(strategy =  GenerationType.IDENTITY)
    private Long id;

    private WithdrawalStatus status;

    private float amount;

    @ManyToOne
    private User user;

    private LocalDateTime date = LocalDateTime.now();


}
