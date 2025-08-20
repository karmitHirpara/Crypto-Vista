package com.crypto_currency_croject.model;


import lombok.Data;

import jakarta.persistence.*;

@Entity
@Data
public class VerificationCode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String otp;

    @Column(unique = true)
    private String mobile;

    @OneToOne
    private User user;

    private Verification_Type verificationType;


}
