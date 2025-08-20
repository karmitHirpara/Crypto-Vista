package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.PaymentDetails;
import com.crypto_currency_croject.model.PaymentDetailsReq;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.repo.PaymentDetailsRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class PaymentDetailsServiceImpl implements PaymentDetailsService {

    @Autowired
    private PaymentDetailsRepo paymentDetailsRepo;

    @Override
    public PaymentDetails addPaymentDetails(String acNo, String acHolder, String isfc, String bankName, User user) {
        if(paymentDetailsRepo.existsByUserId(user.getId())){
            throw new RuntimeException("user has already add a payment details");
        }
        PaymentDetails paymentDetails = new PaymentDetails();
        paymentDetails.setUser(user);
        paymentDetails.setIfsc(isfc);
        paymentDetails.setAccountHolderName(acHolder);
        paymentDetails.setAccountNumber(acNo);
        paymentDetails.setBankName(bankName);
        return paymentDetailsRepo.save(paymentDetails);
    }

    @Override
    public PaymentDetails getUserPaymentDetails(User user) {
        Optional<PaymentDetails> paymentDetails = paymentDetailsRepo.findByUserId(user.getId());
        return paymentDetails.get();
    }

    @Override
    public PaymentDetails addNew(PaymentDetailsReq paymentDetailsReq, User user) {
        PaymentDetails paymentDetails = new PaymentDetails();
        paymentDetails.setBankName(paymentDetailsReq.getBankName());
        paymentDetails.setUser(user);
        paymentDetails.setIfsc(paymentDetailsReq.getIfsc());
        paymentDetails.setAccountNumber(paymentDetailsReq.getAccountNumber());
        paymentDetails.setAccountHolderName(paymentDetailsReq.getAccountHolderName());
        return paymentDetailsRepo.save(paymentDetails);

    }

    @Override
    public void deleteBankAccount(User user) {
        System.out.println(user);
        PaymentDetails paymentDetails = getUserPaymentDetails(user);
        paymentDetailsRepo.delete(paymentDetails);
    }

    @Override
    public PaymentDetails updatePaymentDetails(User user, PaymentDetailsReq req) {
        PaymentDetails paymentDetails = getUserPaymentDetails(user);
        paymentDetails.setBankName(req.getBankName());
        paymentDetails.setAccountNumber(req.getAccountNumber());
        paymentDetails.setIfsc(req.getIfsc());
        paymentDetails.setAccountHolderName(req.getAccountHolderName());
        return paymentDetailsRepo.save(paymentDetails);
    }

    @Override
    public boolean checkAccountContains(Long userid) {
        return false;
    }
}
