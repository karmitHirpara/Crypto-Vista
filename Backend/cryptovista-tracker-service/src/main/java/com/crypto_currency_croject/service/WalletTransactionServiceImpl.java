package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.*;
import com.crypto_currency_croject.repo.WalletTransactionRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class WalletTransactionServiceImpl implements WalletTransactionService{


    @Autowired
    private WalletTransactionRepo walletTransactionRepo;

    @Override
    public List<WalletTransaction> findTransactionsByWallet(Long walletId) {
        List<WalletTransaction> list = walletTransactionRepo.findByWalletId(walletId);
        return list;
    }

    @Override
    public WalletTransaction createTransaction(Wallet userWallet, WalletTransactionType type, Long transferId, String purpose, float amount) {
        WalletTransaction walletTransaction = new WalletTransaction();
        walletTransaction.setAmount(amount);
        walletTransaction.setWallet(userWallet);
        walletTransaction.setPurpose(purpose);
        walletTransaction.setWalletTransactionType(type);
        walletTransaction.setTransferId(transferId);
        walletTransactionRepo.save(walletTransaction);
        return walletTransaction;
    }
}
