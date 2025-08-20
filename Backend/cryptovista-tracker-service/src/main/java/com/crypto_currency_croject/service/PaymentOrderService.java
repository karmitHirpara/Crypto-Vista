package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.PaymentOrder;
import com.crypto_currency_croject.model.PaymentMethod;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.response.PaymentRes;
import com.razorpay.RazorpayException;
import com.stripe.exception.StripeException;

public interface PaymentOrderService {

    PaymentOrder createPayment(User user, Long amount, PaymentMethod paymentMethod);

    PaymentOrder getPaymentOrderById(Long id);

    boolean proccedPaymentOrder(PaymentOrder paymentOrder, String paymentId) throws RazorpayException;

    PaymentRes createRazorPayPaymentLink(User user, Long amount, Long orderId) throws RazorpayException;

    PaymentRes createStripePaymentLink(User user, Long amount, Long orderId) throws StripeException;

}
