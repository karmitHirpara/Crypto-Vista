package com.crypto_currency_croject.Scheduler;

import com.crypto_currency_croject.model.Coin;
import com.fasterxml.jackson.core.JsonProcessingException;


//@Component
public class SchedulerTasks {


//    @Autowired
//    private CoinService coinService;
//
//    @Autowired
//    private ObjectMapper objectMapper;
//
//    @Autowired
//    private RestTemplate restTemplate;

//    private final List<String> coinList = new ArrayList<>(Arrays.asList("bitcoin", "ethereum", "dogecoin"));

    int day = 1;

//    @PostConstruct
    public void fatchInitialCoinData() throws JsonProcessingException {
//        System.out.println("fatchInitialCoinData");
//        coinService.getCoinList(10);
    }


//    @Scheduled(fixedRate = 60 *1000)
//    public void updateCoinData(){
//        System.out.println("use scheduler");
//        for (String coinId : coinList) {
//            try {
//                coinService.getCoinDetailsByApi(coinId);
//                coinService.getMarketChartApi(coinId, 1);
//            } catch (Exception e) {
//                System.err.println("Error fetching data for coin ID " + coinId + ": " + e.getMessage());
//                e.printStackTrace();
//            }
//        }
//    }

//    @Scheduled(fixedRate = 60*1*1000)
//    public void fatchCoinList() throws JsonProcessingException {
//        System.out.println("fatch coinList:" + LocalTime.now());
//        String res = coinService.getTop50CoinByMarkterCapRank();
//        List<Coin> coins = objectMapper.readValue(res, new TypeReference<List<Coin>>() {});
//
//        for (Coin coin : coins) {
//            saveAndMap(coin);
//        }
//    }

//    private void saveAndMap(Coin coin) throws JsonProcessingException {
//        Coin coin1;
////        Coin(id=tron, symbol=trx, name=TRON, image=https://coin-images.coingecko.com/coins/images/1094/large/tron-logo.png?1696502193,
////        currentPrice=0.272785, marketCap=23472036068, marketCapRank=11, fullyDilutedValuation=23472038793,
////        totalVolume=2073183159, high24h=0.297046, low24h=0.27092, priceChange24h=-0.02114415305072731,
////        priceChangePercentage24h=-7.19363, marketCapChange24h=-1.8682936825498161E9,
////        marketCapChangePercentage24h=-7.37281, circulatingSupply=8.623294776522723E10,
////        totalSupply=8.623295777642117E10, maxSupply=null, ath=0.431288, athChangePercentage=-36.76188,
////        athDate=2024-12-04T00:10:40.323Z, atl=0.00180434, atlChangePercentage=15015.68816,
////        atlDate=2017-11-12T00:00:00.000Z, lastUpdated=2024-12-18T06:00:36.076Z)
//
//
//        coin1 = new Coin();
//        coin1.setId(coin.getId());
//        coin1.setName(coin.getName());
//        coin1.setSymbol(coin.getSymbol());
//        coin1.setImage(coin.getImage());
//        coin1.setCurrentPrice(coin.getCurrentPrice());
//        coin1.setMarketCap(coin.getMarketCap());
//        coin1.setMarketCapRank(coin.getMarketCapRank());
//        coin1.setTotalVolume(coin.getTotalVolume());
//        coin1.setHigh24h(coin.getHigh24h());
//        coin1.setLow24h(coin.getLow24h());
//        coin1.setPriceChange24h(coin.getPriceChange24h());
//        coin1.setPriceChangePercentage24h(coin.getPriceChangePercentage24h());
//        coin1.setMarketCapChange24h(coin.getMarketCapChange24h());
//        coin1.setMarketCapChangePercentage24h(coin.getPriceChangePercentage24h());
//        coin1.setTotalSupply(coin.getTotalVolume());
//        coin1.setAtlDate(coin.getAtlDate());
//        coin1.setLastUpdated(coin.getLastUpdated());
//        coin1.setFullyDilutedValuation(coin.getFullyDilutedValuation());
//    }
//




}
