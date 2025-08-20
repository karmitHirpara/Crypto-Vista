package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.PaymentOrder;
import com.crypto_currency_croject.model.PaymentMethod;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.response.PaymentRes;
import com.crypto_currency_croject.service.PaymentOrderService;
import com.crypto_currency_croject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private PaymentOrderService paymentOrderService;

    @Autowired
    private UserService userService;

    @PostMapping("/{paymentMethod}/amount/{amount}")
    public ResponseEntity<PaymentRes> paymentHolder(
            @PathVariable("paymentMethod") PaymentMethod paymentMethod,
            @PathVariable("amount") Long amount,
            @RequestHeader(JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);
        PaymentRes res;

        PaymentOrder order = paymentOrderService.createPayment(user, amount, paymentMethod);
        if(order.getPaymentMethod().equals(PaymentMethod.RAZORPAY)){
            res = paymentOrderService.createRazorPayPaymentLink(user, amount, order.getId());
        }else{
            res = paymentOrderService.createStripePaymentLink(user, amount, order.getId());
        }

        return new ResponseEntity<>(res, HttpStatus.OK);
    }
}

