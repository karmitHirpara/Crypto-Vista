package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Order;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Wallet;

public interface WalletService {

    Wallet getUserWallet(User user);

    Wallet addBalance(Wallet wallet, float money);

    Wallet findWalletById(Long id);

    Wallet walletToWalletTransfer(User sender, Wallet receiverWallet, float amount);

    Wallet payOrderPayment(Order order, User user);

    Wallet findWalletByEmail(String email);
}
