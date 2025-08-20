package com.crypto_currency_croject.model;

import jakarta.persistence.*;
import lombok.Data;


@Entity
@Data
public class Asset {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double quantity, buyPrice;

    @ManyToOne
    private Coin coin;

    @ManyToOne
    private User user;

}
