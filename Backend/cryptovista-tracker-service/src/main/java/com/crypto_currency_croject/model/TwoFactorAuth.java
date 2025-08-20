package com.crypto_currency_croject.model;

import lombok.Data;

@Data
public class TwoFactorAuth {

    private boolean isEnable = false;

    private Verification_Type sendTo;
}
