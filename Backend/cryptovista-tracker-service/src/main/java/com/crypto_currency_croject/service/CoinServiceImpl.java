package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.repo.CoinRepo;
import com.crypto_currency_croject.response.PromptBody;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;


@Service
public class CoinServiceImpl implements CoinService {

    @Autowired
    private CoinRepo coinRepo;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private RestTemplate restTemplate;

//    private List<Proxy> proxies = Arrays.asList(
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.1", 8080)),
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.2", 8081)),
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.3", 8082))
//    );
//
//    private Proxy getNextProxy(){
//        return proxies.get(new Random().nextInt(proxies.size()));
//    }

    public List<Coin> getCoinList(int page) throws JsonProcessingException {
        try {
            String url = "http://localhost:8081/coins?page=" + page;
            List<Coin> coins = restTemplate.getForObject(url, List.class);
            return coins;
        }catch (Exception e){
            System.out.println(e.getMessage());
        }
        return null;

    }

    public String getMarketChart(String coinId, int days) throws JsonProcessingException{
        try {
            String url = "http://localhost:8081/coins/" + coinId + "/chart?days=" + days;
            String res = restTemplate.getForObject(url, String.class);
            return res;
        }catch (Exception e){
            System.out.println(e.getMessage());
        }
        return "";
    }

    public String searchCoin(String keyword){
        String url = "http://localhost:8081/coins/search?q="+keyword;
        String res = restTemplate.getForObject(url, String.class);
        return res;
    }

    public List<Coin> getTop50CoinByMarkterCapRank() throws JsonProcessingException{
        String url = "http://localhost:8081/coins/top50";
        List<Coin> coins = restTemplate.getForObject(url, List.class);
        return coins;
    }

    public List<Coin> getTreadingCoins() throws JsonProcessingException{
        String url = "http://localhost:8081/coins/top50";
        List<Coin> coins = restTemplate.getForObject(url, List.class);
        return coins;
    }

    public Coin getCoinDetailsByApi(String coinId) throws JsonProcessingException{
        String url = "http://localhost:8081/coins/details/"+coinId;
        Coin coin = restTemplate.getForObject(url, Coin.class);
        return coin;
    }


    public Double getCurrentPrice(String symbol) throws JsonProcessingException {
        symbol = symbol.toUpperCase(Locale.ROOT);
        String url = "https://min-api.cryptocompare.com/data/price?fsym="+symbol+"&tsyms=USD";
        HttpHeaders headers = new HttpHeaders();
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        ResponseEntity<String> priceRes = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);

        JsonNode jsonNode = objectMapper.readTree(priceRes.getBody());
        double price = jsonNode.get("USD").asDouble();
        return price;
    }

    @Override
    public Coin findById(String coinId) throws JsonProcessingException {
        Coin coin = getCoinDetailsByApi(coinId);
        return coinRepo.save(coin);
    }

    @Override
    public String getChatResponse(PromptBody prompt) {
        String url = "http://localhost:8082/ai/chat";
        String res = restTemplate.postForObject(url, prompt, String.class);
        System.out.println(res);
        return res;
    }

}



