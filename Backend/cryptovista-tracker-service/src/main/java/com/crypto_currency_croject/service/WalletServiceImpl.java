package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.*;
import com.crypto_currency_croject.repo.WalletRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.NoSuchElementException;

@Service
public class WalletServiceImpl implements WalletService{

    @Autowired
    private WalletRepo walletRepo;

    @Override
    public Wallet getUserWallet(User user) {
        Wallet wallet = walletRepo.findByUserId(user.getId());
        if(wallet == null){
            wallet = new Wallet();
            wallet.setUser(user);
            walletRepo.save(wallet);
        }
        return wallet;
    }

    @Override
    public Wallet addBalance(Wallet wallet, float money) {
        wallet.setBalance(wallet.getBalance().add(BigDecimal.valueOf(money)));
        return walletRepo.save(wallet);
    }

    @Override
    public Wallet findWalletById(Long walletId) {
        return walletRepo.findById(walletId).orElseThrow(()->new NoSuchElementException("wallet not found"));
    }

    @Override
    public Wallet walletToWalletTransfer(User sender, Wallet receiverWallet, float amount) {
        Wallet senderWallet = getUserWallet(sender);

        if(senderWallet.getBalance().compareTo(BigDecimal.valueOf(amount))<0) throw new RuntimeException("Insufficient Balance");

        senderWallet.setBalance(senderWallet.getBalance().subtract(BigDecimal.valueOf(amount)));
        walletRepo.save(senderWallet);

        receiverWallet.setBalance(receiverWallet.getBalance().add(BigDecimal.valueOf(amount)));
        walletRepo.save(receiverWallet);

        return senderWallet;
    }

    @Override
    public Wallet payOrderPayment(Order order, User user) {
        Wallet wallet = getUserWallet(user);

        if (order.getPrice() == null || wallet.getBalance() == null) {
            throw new IllegalArgumentException("Order price or wallet balance cannot be null");
        }

        if (order.getOrderType().equals(OrderType.BUY)) {
            BigDecimal newBalance = wallet.getBalance().subtract(order.getPrice());

            // Check if the new balance is negative
            if (newBalance.compareTo(BigDecimal.ZERO) < 0) {
                throw new RuntimeException("Insufficient funds for this amount");
            }

            // Apply rounding after validation
            wallet.setBalance(newBalance.setScale(3, RoundingMode.FLOOR));

        } else {
            // SELL order: Increase balance
            BigDecimal newBalance = wallet.getBalance().add(order.getPrice()).setScale(3, RoundingMode.FLOOR);
            wallet.setBalance(newBalance);
        }

        return walletRepo.save(wallet);
    }


    @Override
    public Wallet findWalletByEmail(String email) {
        Wallet wallet = walletRepo.findAll().stream()
                .filter(wallet1 -> wallet1.getUser().getEmail().equals(email))
                .findFirst().orElseThrow(()->new UsernameNotFoundException("email not valid"));
        return wallet;
    }
}
