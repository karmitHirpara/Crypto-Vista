package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.WatchList;

public interface WatchListService {

    WatchList findUserWatchList(Long userId) throws Exception;

    WatchList createWatchList(User user);

    WatchList findById(Long id) throws Exception;

    void addItemtoCoin(Coin coin, User user) throws Exception;

    boolean checkCoinIsSaved(String coinId, Long UserId) throws Exception;
}
