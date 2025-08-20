package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.Verification_Type;

import java.util.List;

public interface UserService {

    User findUserByJwt(String jwt) throws Exception;

    User findUserByEmail(String email);

    User findUserById(Long userId);

    User enableTwoFactorAuth(Verification_Type verificationType, String sendTo, User user);

    String updatePassword(User user, String newPassword);

    void addUser(User user);

    List<User> getAll();

    String sendEmailvalidationOTP(String email) throws Exception;

    void deleteUser(String email);
}
