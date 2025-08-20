package com.crypto_currency_croject.model;

import lombok.Data;

@Data
public class PaymentDetailsReq {
    private String accountNumber,accountHolderName,ifsc,bankName,confirmAccountNumber;
}
