package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.PaymentDetails;
import com.crypto_currency_croject.model.PaymentDetailsReq;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.service.PaymentDetailsService;
import com.crypto_currency_croject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/payment-details")
public class PaymentDetailsController {

    @Autowired
    private UserService userService;

    @Autowired
    private PaymentDetailsService paymentDetailsService;

    @PostMapping("/post")
    public ResponseEntity<?> addPaymentDetails(@RequestBody PaymentDetailsReq paymentDetailsReq,
                                               @RequestHeader(JWT_HEADER) String jwt) throws Exception{
        User user = userService.findUserByJwt(jwt);

//        PaymentDetails paymentDetails = paymentDetailsService.addPaymentDetails(
//                                                        paymentDetailsReq.getAccountNumber(),
//                                                        paymentDetailsReq.getAccountHolderName(),
//                                                        paymentDetailsReq.getIfsc(),
//                                                        paymentDetailsReq.getBankName(),
//                                                        user);
//        if(paymentDetailsService.checkAccountContains(user.getId()))
//            throw new RuntimeException("user has already an account");
        PaymentDetails paymentDetails = paymentDetailsService.addNew(paymentDetailsReq, user);

        return new ResponseEntity<>(paymentDetails, HttpStatus.CREATED);
    }

    @GetMapping("/get")
    public ResponseEntity<?> getUsersByPaymentDetails(@RequestHeader(JWT_HEADER) String jwt) throws Exception{
        User user = userService.findUserByJwt(jwt);
        if(user == null){
            throw new RuntimeException("User is not exists");
        }
        PaymentDetails paymentDetails = paymentDetailsService.getUserPaymentDetails(user);
        return new ResponseEntity<>(paymentDetails, HttpStatus.OK);
    }

    @DeleteMapping("/delete")
    public ResponseEntity<?> deleteBankAccount(@RequestHeader(JWT_HEADER) String jwt) throws Exception{
        User user = userService.findUserByJwt(jwt);
        paymentDetailsService.deleteBankAccount(user);
        return new ResponseEntity<>("paymentDetails delete success", HttpStatus.OK);
    }
}
