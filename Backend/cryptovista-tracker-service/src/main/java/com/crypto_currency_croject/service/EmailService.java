package com.crypto_currency_croject.service;


import jakarta.mail.MessagingException;

public interface EmailService {

    void sendVerificationOTPEmail(String email, String otp) throws MessagingException, Exception;

    void sendWithdrawalMessage(float amount, String email) throws MessagingException, Exception;

    void sendEmailValidationOTP(String email, String otp) throws MessagingException, Exception;
}
