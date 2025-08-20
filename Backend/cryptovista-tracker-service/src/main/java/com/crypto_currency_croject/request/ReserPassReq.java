package com.crypto_currency_croject.request;

import lombok.Data;

@Data
public class ReserPassReq {

    private String uiOtp, dbOtp;

    private String email;

}
