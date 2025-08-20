package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.*;
import com.crypto_currency_croject.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api")
public class WithdrawalController {

    @Autowired
    private WithdrawalService withdrawalService;

    @Autowired
    private WalletService walletService;

    @Autowired
    private UserService userService;

    @Autowired
    private WalletTransactionServiceImpl walletTransactionServiceImpl;

    @Autowired
    private EmailService emailService;


    @Transactional
    @PostMapping("/withdrawal/{amount}")
    public ResponseEntity<?> withdrawalReq(@PathVariable("amount") float amount, @RequestHeader(JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);
        Wallet userWallet = walletService.getUserWallet(user);

        Withdrawal withdrawal = null;
        try {
            float bal = userWallet.getBalance().floatValue();
            if(bal<amount){
                withdrawal = withdrawalService.reqWithdrawal(amount, user, WithdrawalStatus.DECLINE);
                return new ResponseEntity<>(withdrawal, HttpStatus.INSUFFICIENT_STORAGE);
            }
            withdrawal = withdrawalService.reqWithdrawal(amount, user, WithdrawalStatus.SUCCESS);
            walletService.addBalance(userWallet, -withdrawal.getAmount());

            WalletTransaction walletTransaction = walletTransactionServiceImpl.createTransaction(
                    userWallet,
                    WalletTransactionType.WITHDRAWAL,
                    null,
                    "bank account withdrawal",
                    withdrawal.getAmount()
            );

            emailService.sendWithdrawalMessage(amount, user.getEmail());

        }catch (RuntimeException e){
            withdrawal = withdrawalService.reqWithdrawal(amount, user, WithdrawalStatus.PENDING);
        }


        return new ResponseEntity<>(withdrawal, HttpStatus.OK);
    }

    @PatchMapping("/admin/withdrawal/{id}/processed/{accept}")
    public ResponseEntity<?> withdrawalReq(@PathVariable("accept") boolean accept,
                                           @PathVariable("id") Long id,
                                           @RequestHeader(JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);
        Withdrawal withdrawal = withdrawalService.processWithWithdrawal(id, accept);

        Wallet userWallet = walletService.getUserWallet(user);
        walletService.addBalance(userWallet, -withdrawal.getAmount());

        if(!accept){
            walletService.addBalance(userWallet, withdrawal.getAmount());
        }
        return new ResponseEntity<>(withdrawal, HttpStatus.OK);
    }

    @GetMapping("/withdrawal")
    public ResponseEntity<?> withdrawalReq(@RequestHeader(JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);
        List<Withdrawal> withdrawalList = withdrawalService.getUserWithdrawalHistory(user);
        return new ResponseEntity<>(withdrawalList, HttpStatus.OK);
    }

    @GetMapping("/admin/withdrawal")
    public ResponseEntity<?> getAllWithdrawalReq(@RequestHeader(JWT_HEADER) String jwt) throws Exception {
        List<Withdrawal> withdrawalList = withdrawalService.getAllWithdrawalReq();
        return new ResponseEntity<>(withdrawalList, HttpStatus.OK);
    }



}
