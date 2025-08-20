package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.WatchList;
import com.crypto_currency_croject.repo.WatchListRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
public class WatchListServiceImpl implements WatchListService {

    @Autowired
    private WatchListRepo watchListRepo;

    @Autowired
    private UserService userService;

    @Autowired
    private CoinService coinService;

    @Override
    public WatchList findUserWatchList(Long userId) throws Exception {
        WatchList watchList = watchListRepo.findByUserId(userId);
        if(watchList == null){
            return createWatchList(userService.findUserById(userId));
        }
        return watchList;
    }

    @Override
    public WatchList createWatchList(User user) {
        WatchList watchList = new WatchList();
        watchList.setUser(user);
        watchList.setCoins(new ArrayList<>());
        return watchListRepo.save(watchList);
    }

    @Override
    public WatchList findById(Long id) throws Exception {
        return watchListRepo.findById(id).orElseThrow(()->new Exception("WatchList Not Found"));
    }

    @Override
    public void addItemtoCoin(Coin coin, User user) throws Exception {
        WatchList watchList = findUserWatchList(user.getId());
        if(watchList.getCoins().contains(coin)){
            System.out.println("delete coin " + coin.getId());
            watchList.getCoins().remove(coin);
        }else{
            System.out.println("save coin " + coin.getId());
            watchList.getCoins().add(coin);
        }
        watchListRepo.save(watchList);
    }

    @Override
    public boolean checkCoinIsSaved(String coinId, Long userId) throws Exception {
        WatchList watchList = findUserWatchList(userId);
        boolean findCoin = watchList.getCoins().stream()
                .anyMatch(coin -> coin.getId().equals(coinId));
        System.out.println(findCoin);
        return findCoin;
    }
}
