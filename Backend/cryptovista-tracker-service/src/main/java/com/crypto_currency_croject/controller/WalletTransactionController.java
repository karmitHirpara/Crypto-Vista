package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Wallet;
import com.crypto_currency_croject.model.WalletTransaction;
import com.crypto_currency_croject.service.WalletTransactionService;
import com.crypto_currency_croject.service.WalletTransactionServiceImpl;
import com.crypto_currency_croject.service.UserService;
import com.crypto_currency_croject.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/transaction")
public class WalletTransactionController {

    @Autowired
    private WalletTransactionService walletTransactionService;

    @Autowired
    private UserService userService;

    @Autowired
    private WalletService walletService;

    @GetMapping
    public ResponseEntity<?> getUserWallet(@RequestHeader(JWT_HEADER) String jwt) throws Exception{
        User user = userService.findUserByJwt(jwt);
        Wallet wallet = walletService.getUserWallet(user);

        List<WalletTransaction> walletTransactions = walletTransactionService.findTransactionsByWallet(wallet.getId());
        return new ResponseEntity<>(walletTransactions, HttpStatus.OK);
    }
}
