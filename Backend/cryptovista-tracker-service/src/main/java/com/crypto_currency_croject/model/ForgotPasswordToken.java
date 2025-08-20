package com.crypto_currency_croject.model;

import lombok.Data;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Data
public class ForgotPasswordToken {

    @Id
    private String id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String otp;

    private LocalDateTime otpExpiry;

    private int attempt;

}
