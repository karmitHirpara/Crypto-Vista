package io.reflectoring.demo.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import io.reflectoring.demo.model.Coin;

import java.io.IOException;
import java.util.List;

public interface CoinService {

    List<Coin> getCoinList(int page) throws JsonProcessingException;

    String getMarketChart(String coinId, int days) throws IOException;

    Coin getCoinDetails(String coinId) throws JsonProcessingException;

    Coin findById(String coidId);

    String searchCoin(String coin);

    List<Coin> getTop50CoinByMarkterCapRank() throws JsonProcessingException;

    List<Coin> getTreadingCoins() throws JsonProcessingException;

    Double getCurrentPrice(String symbol) throws JsonProcessingException;
}
