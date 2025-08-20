package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.PaymentDetails;
import com.crypto_currency_croject.model.PaymentDetailsReq;
import com.crypto_currency_croject.model.User;

public interface PaymentDetailsService {

    PaymentDetails addPaymentDetails(String acNo, String acHolder, String isfc, String bankName, User user);

    PaymentDetails getUserPaymentDetails(User user);


    PaymentDetails addNew(PaymentDetailsReq paymentDetailsReq, User user);

    void deleteBankAccount(User user);

    PaymentDetails updatePaymentDetails(User user, PaymentDetailsReq req);

    boolean checkAccountContains(Long id);
}

