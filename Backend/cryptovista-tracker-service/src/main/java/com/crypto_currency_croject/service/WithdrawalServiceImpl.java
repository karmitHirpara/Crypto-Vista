package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Withdrawal;
import com.crypto_currency_croject.model.WithdrawalStatus;
import com.crypto_currency_croject.repo.WithdrawalRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class WithdrawalServiceImpl implements WithdrawalService{

    @Autowired
    private WithdrawalRepo withdrawalRepo;

    @Override
    public Withdrawal reqWithdrawal(float amount, User user, WithdrawalStatus type) {
        Withdrawal withdrawal = new Withdrawal();
        withdrawal.setAmount(amount);
        withdrawal.setUser(user);
        withdrawal.setStatus(type);
        return withdrawalRepo.save(withdrawal);
    }

    @Override
    public Withdrawal processWithWithdrawal(Long withdrawalId, boolean accept) {
        Optional<Withdrawal> optionalWithdrawal = withdrawalRepo.findById(withdrawalId);
        if(!optionalWithdrawal.isPresent() || optionalWithdrawal == null)
            throw new UsernameNotFoundException("withdrawal not found");

        Withdrawal withdrawal = optionalWithdrawal.get();
        withdrawal.setDate(LocalDateTime.now());

        if(accept) withdrawal.setStatus(WithdrawalStatus.SUCCESS);
        else withdrawal.setStatus(WithdrawalStatus.DECLINE);
        return withdrawal;
    }

    @Override
    public List<Withdrawal> getUserWithdrawalHistory(User user) {
        return withdrawalRepo.findByUserId(user.getId());
    }

    @Override
    public List<Withdrawal> getAllWithdrawalReq() {
        return withdrawalRepo.findAll();
    }
}
