package com.crypto_currency_croject.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.Data;

import jakarta.persistence.*;

@Entity
@Data
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double quantity;

    @ManyToOne
    private Coin coin;

    private double buyPrice, sellPrice;

    @JsonIgnore
    @OneToOne
    private Order order;

}
