package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.model.WatchList;
import com.crypto_currency_croject.service.CoinService;
import com.crypto_currency_croject.service.UserService;
import com.crypto_currency_croject.service.WatchListService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/watchlist")
public class WatchListController {

    @Autowired
    private WatchListService watchListService;

    @Autowired
    private UserService userService;

    @Autowired
    private CoinService coinService;

    @GetMapping("/user")
    public ResponseEntity<?> getUserWatchList(@RequestHeader(JWT_HEADER) String jwt) throws Exception {
        Long userId = userService.findUserByJwt(jwt).getId();
        WatchList watchList = watchListService.findUserWatchList(userId);
        return new ResponseEntity<>(watchList, HttpStatus.OK);
    }

    @GetMapping("/{watchListId}")
    public ResponseEntity<?> getWatchListById(@PathVariable("watchListId") Long watchListId) throws Exception {
        WatchList watchList = watchListService.findUserWatchList(watchListId);
        return new ResponseEntity<>(watchList, HttpStatus.OK);
    }

    @PatchMapping("/add/Coin/{coinId}")
    public ResponseEntity<?> getWatchListById(@RequestHeader(JWT_HEADER) String jwt, @PathVariable("coinId") String coinId) throws Exception {
        User user = userService.findUserByJwt(jwt);
        Coin coin = coinService.findById(coinId);
        watchListService.addItemtoCoin(coin, user);
        return new ResponseEntity<>("success saved", HttpStatus.OK);
    }

    @GetMapping("issaved/{coinId}")
    public ResponseEntity<?> checkCoinIsSaved(@RequestHeader(JWT_HEADER) String jwt, @PathVariable("coinId") String coinId) throws Exception {
        User user = userService.findUserByJwt(jwt);
        boolean saved = watchListService.checkCoinIsSaved(coinId, user.getId());
        System.out.println("issaved " + coinId + "->" +saved);
        return new ResponseEntity<>(saved, HttpStatus.OK);
    }

}
