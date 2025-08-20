package com.crypto_currency_croject.request;

import lombok.Data;

@Data
public class RequestPasswordReq {
    private String pin, password, email;
}
