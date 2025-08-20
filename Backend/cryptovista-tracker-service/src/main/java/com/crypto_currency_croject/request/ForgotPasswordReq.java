package com.crypto_currency_croject.request;

import com.crypto_currency_croject.model.Verification_Type;
import lombok.Data;

@Data
public class ForgotPasswordReq {

    private String email;
    private String otp;

//    private Verification_Type verificationType;
}
