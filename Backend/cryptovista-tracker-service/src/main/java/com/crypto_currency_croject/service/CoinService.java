package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.response.PromptBody;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;

import java.util.List;

public interface CoinService {

    List<Coin> getCoinList(int page) throws JsonProcessingException;

    String getMarketChart(String coinId, int days) throws JsonProcessingException;

    String searchCoin(String keyword);

    List<Coin> getTop50CoinByMarkterCapRank() throws JsonProcessingException;

    List<Coin> getTreadingCoins() throws JsonProcessingException;

    Coin getCoinDetailsByApi(String coinId) throws JsonProcessingException;

    Double getCurrentPrice(String symbol) throws JsonProcessingException;

    Coin findById(String coinId) throws JsonProcessingException;

    String getChatResponse(PromptBody prompt);
}
