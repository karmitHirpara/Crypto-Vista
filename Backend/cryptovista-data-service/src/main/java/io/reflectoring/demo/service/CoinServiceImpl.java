package io.reflectoring.demo.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.reflectoring.demo.model.Coin;
import io.reflectoring.demo.model.TreadingCoin;
import io.reflectoring.demo.repository.CoinRepo;
import io.reflectoring.demo.repository.RedisRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.io.IOException;
import java.util.*;

@Slf4j
@Service
@EnableCaching
public class CoinServiceImpl implements CoinService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Autowired
    private CoinRepo coinRepo;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private RedisRepository redisRepository;

//    private List<Proxy> proxies = Arrays.asList(
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.1", 8080)),
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.2", 8081)),
//            new Proxy(Proxy.Type.HTTP, new InetSocketAddress("127.0.0.3", 8082))
//    );
//
//    private Proxy getNextProxy(){
//        return proxies.get(new Random().nextInt(proxies.size()));
//    }

    @Override
    public List<Coin> getCoinList(int page) throws JsonProcessingException {
        String key = "coinList_"+page;
        String print;
        print = Thread.currentThread().getStackTrace()[1].getMethodName() + ": ";
        if(redisRepository.serverIsRun() && redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            List<Coin> coinList = redisRepository.get(key);
            System.out.println("coinCha");
            return coinList;
        }
        String pageStr = String.valueOf(page);
        String addUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page="+page;
        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);
        List<Coin> coinList = objectMapper.readValue(res.getBody(), new TypeReference<>() {});

        if(redisRepository.serverIsRun()) redisRepository.set(key, coinList, 120l);
        return coinList;
    }

    @Override
    public List<Coin> getTop50CoinByMarkterCapRank() throws JsonProcessingException{
        String key = "top-50";
        String print;

//        print = Thread.currentThread().getStackTrace()[1].getMethodName() + ": ";
        if(redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            List<Coin> coinList = redisRepository.get(key);
            System.out.println("coin50Cha");
            return coinList;
        }
        String addUrl = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=50&page=1";

        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        headers.setContentType(MediaType.APPLICATION_JSON);
        HttpEntity entity = new HttpEntity<>("parameters", headers);
        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);

        List<Coin> coins = objectMapper.readValue(res.getBody(), new TypeReference<List<Coin>>() {});
        if(redisRepository.serverIsRun()) redisRepository.set(key, coins, 180l);
        return coins;
    }


    @Override
    public String getMarketChart(String coinId, int days) throws IOException {
        String key = "marketChart-"+coinId + "-"+days;
        String print;
        print = Thread.currentThread().getStackTrace()[1].getMethodName() + ": ";
        if(redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            LinkedHashMap res = redisRepository.get(key);
            Object o = redisRepository.get(key);
            System.out.println("Chart");

            return res.get("body").toString();
        }
        String addUrl = "https://api.coingecko.com/api/v3/coins/" + coinId + "/market_chart?vs_currency=usd&days=" + days;

        System.out.println(Thread.currentThread().getStackTrace()[1].getMethodName());
        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);
        if(redisRepository.serverIsRun()) redisRepository.set(key, res, 180l);
        return res.getBody();
    }

    @Override
    public List<Coin> getTreadingCoins() throws JsonProcessingException {
        String key = "treadingCoins";
        String print;
        print = Thread.currentThread().getStackTrace()[1].getMethodName() + ": ";
        if(redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            List<Coin> coinList = redisRepository.get(key);
            System.out.println("tredn");
            return coinList;
        }
        String addUrl = "https://api.coingecko.com/api/v3/search/trending";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");

        HttpEntity<String> entity = new HttpEntity<>("parameters", headers);
        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);

        JsonNode rootNode = objectMapper.readTree(res.getBody());
        List<Coin> coins = new ArrayList<>();

        if (rootNode.has("coins")) {
            for (JsonNode coinNode : rootNode.get("coins")) {
                JsonNode itemNode = coinNode.get("item");
                if (itemNode != null) {
                    TreadingCoin coin = new TreadingCoin();
                    coin.setId(itemNode.get("id").asText());
                    coin.setName(itemNode.get("name").asText());
                    coin.setSymbol(itemNode.get("symbol").asText());
                    coin.setMarketCapRank(itemNode.get("market_cap_rank").asInt());
                    coin.setLarge(itemNode.get("large").asText());

                    if (itemNode.has("data") && itemNode.get("data").has("price")) {
                        coin.setPriceUsd(itemNode.get("data").get("price").asDouble());
                    }

                    if (itemNode.has("data")) {
                        JsonNode dataNode = itemNode.get("data");
                        if (dataNode.has("market_cap")) {
                            coin.setMarketCap(dataNode.get("market_cap").asText().replaceAll("[^\\d]", ""));
                        }
                        if (dataNode.has("total_volume")) {
                            coin.setTotalVolume(dataNode.get("total_volume").asText().replaceAll("[^\\d]", ""));
                        }
                    }

                    Coin mapCoin = new Coin();
                    mapCoin.setId(coin.getId());
                    mapCoin.setName(coin.getName());
                    mapCoin.setSymbol(coin.getSymbol());
                    mapCoin.setMarketCapRank(coin.getMarketCapRank());
                    mapCoin.setCurrentPrice(coin.getPriceUsd());
                    mapCoin.setImage(coin.getLarge());

                    if (coin.getMarketCap() != null && !coin.getMarketCap().isEmpty()) {
                        try {
                            mapCoin.setMarketCap(Long.parseLong(coin.getMarketCap()));
                        } catch (NumberFormatException e) {
                            System.err.println("Invalid market cap format for coin: " + coin.getId());
                        }
                    }
                    coins.add(mapCoin);
                }
            }
        }
        if(redisRepository.serverIsRun()) redisRepository.set(key,  coins, 180l);
        return coins;
    }

    @Override
    public Coin getCoinDetails(String coinId) throws JsonProcessingException {
        String key = "coinList_1";
        if(redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            ArrayList<LinkedHashMap<String, Object>> coins = redisRepository.get(key);

            Optional<Coin> optionalCoin = coins.stream()
                    .map(map -> objectMapper.convertValue(map, Coin.class))
                    .filter(coin -> coin.getId().equals(coinId))
                    .findFirst();
            System.out.println("coindetails");
//            for(LinkedHashMap map : coins){
//                Coin coin = objectMapper.convertValue(map, Coin.class);
//                coinArrayList.add(coin);
//            }
            if(optionalCoin != null && optionalCoin.isPresent()){
                return optionalCoin.get();
            }

        }
        key = "coinDetails-"+coinId;
        String print;
        print = Thread.currentThread().getStackTrace()[1].getMethodName() + ": ";
        if(redisRepository.serverIsRun() && redisRepository.hasKey(key)){
            String res = redisRepository.get(key);

            JsonNode node = objectMapper.readTree(res);
            Coin coin = mapJsonToCoin(node);
            return coin;
        }
        String addUrl = "https://api.coingecko.com/api/v3/coins/" + coinId;

        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        RestTemplate restTemplate = new RestTemplate();
        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);

        JsonNode jsonNode = objectMapper.readTree(res.getBody());
        if(redisRepository.serverIsRun()) redisRepository.set(key, res.getBody(), 180l);
        return mapJsonToCoin(jsonNode);
    }

    @Override
    public String searchCoin(String coin) {
        String addUrl = "https://api.coingecko.com/api/v3/search?query=" + coin;
        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        ResponseEntity<String> res = restTemplate.exchange(addUrl, HttpMethod.GET, entity, String.class);
        return res.getBody();
    }

    
    @Override
    public Double getCurrentPrice(String symbol) throws JsonProcessingException {
        symbol = symbol.toUpperCase(Locale.ROOT);
        String url = "https://min-api.cryptocompare.com/data/price?fsym="+symbol+"&tsyms=USD";
        HttpHeaders headers = new HttpHeaders();
        headers.add("User-Agent", "Mozilla/5.0 (compatible; SpringBootApp/1.0)");
        HttpEntity entity = new HttpEntity<>("parameters", headers);

        ResponseEntity<String> priceRes = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);

        JsonNode jsonNode = objectMapper.readTree(priceRes.getBody());
        double price = jsonNode.get("USD").asDouble();
        return price;
    }

    private Coin mapJsonToCoin(JsonNode jsonNode) throws JsonProcessingException {
        Coin coin = new Coin();
        coin.setId(jsonNode.get("id").asText());
        coin.setName(jsonNode.get("name").asText());
        coin.setSymbol(jsonNode.get("symbol").asText());
        coin.setImage(jsonNode.get("image").get("large").asText());

        JsonNode marketData = jsonNode.get("market_data");
        coin.setCurrentPrice(marketData.get("current_price").get("usd").asDouble());
        coin.setMarketCap(marketData.get("market_cap").get("usd").asLong());
        coin.setMarketCapRank(marketData.get("market_cap_rank").asInt());
        coin.setTotalVolume(marketData.get("total_volume").asLong());
        coin.setHigh24h(marketData.get("high_24h").get("usd").asDouble());
        coin.setLow24h(marketData.get("low_24h").get("usd").asDouble());
        coin.setPriceChange24h(marketData.get("price_change_24h").asDouble());
        coin.setPriceChangePercentage24h(marketData.get("price_change_percentage_24h").asDouble());
        coin.setMarketCapChange24h(marketData.get("market_cap_change_24h").asLong());
        coin.setMarketCapChangePercentage24h(marketData.get("market_cap_change_percentage_24h").asDouble());
        coin.setTotalSupply(marketData.get("total_supply").asLong());
        return coinRepo.save(coin);
    }


    @Override
    public Coin findById(String coidId) {
        return coinRepo.findById(coidId).orElse(null);
    }
}

