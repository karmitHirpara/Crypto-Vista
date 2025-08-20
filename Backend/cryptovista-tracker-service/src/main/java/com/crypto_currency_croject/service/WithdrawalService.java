package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Withdrawal;
import com.crypto_currency_croject.model.WithdrawalStatus;

import java.util.List;

public interface WithdrawalService {

    Withdrawal reqWithdrawal(float amount, User user, WithdrawalStatus type);

    Withdrawal processWithWithdrawal(Long withdrawalId, boolean accept);

    List<Withdrawal> getUserWithdrawalHistory(User user);

    List<Withdrawal> getAllWithdrawalReq();





}
