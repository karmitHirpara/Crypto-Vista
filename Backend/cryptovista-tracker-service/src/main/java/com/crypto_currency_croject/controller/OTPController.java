package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.service.TwoFactorOtpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.print.DocFlavor;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api")
public class OTPController {

    @Autowired
    private TwoFactorOtpService twoFactorOtpService;

    @GetMapping("two-factore")
    public ResponseEntity<?> getTwoFactorOtp(@RequestHeader(JWT_HEADER) String jwt){
        return null;

    }
}
