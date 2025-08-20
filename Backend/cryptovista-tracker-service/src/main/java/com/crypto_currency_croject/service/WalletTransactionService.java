package com.crypto_currency_croject.service;


import com.crypto_currency_croject.model.Wallet;
import com.crypto_currency_croject.model.WalletTransaction;
import com.crypto_currency_croject.model.WalletTransactionType;

import java.util.List;

public interface WalletTransactionService {

    List<WalletTransaction> findTransactionsByWallet(Long walletId);

    WalletTransaction createTransaction(Wallet userWallet, WalletTransactionType type, Long transferId, String purpose, float amount);
}
