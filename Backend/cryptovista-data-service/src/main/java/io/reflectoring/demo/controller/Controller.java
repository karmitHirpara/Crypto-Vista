package io.reflectoring.demo.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import io.reflectoring.demo.model.Coin;
import io.reflectoring.demo.service.CoinService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/coins")
public class Controller {

    @Autowired
    private CoinService coinService;

    @Autowired
    private ObjectMapper objectMapper;

    @GetMapping
    public ResponseEntity<?> getCoinList(@RequestParam(required = false,name="page") Integer page) throws JsonProcessingException {
        List<Coin> coinList = coinService.getCoinList(page);
        return new ResponseEntity<>(coinList, HttpStatus.OK);
    }

    @GetMapping("/top50")
    public ResponseEntity<?> getTop50CoinByMarkterCapRank() throws JsonProcessingException {
        List<Coin> coins = coinService.getTop50CoinByMarkterCapRank();
//        JsonNode jsonNode = objectMapper.readTree(coin);
        return new ResponseEntity<>(coins, HttpStatus.OK);
    }

    @GetMapping("/trending")
    public ResponseEntity<?> trendingCoins() throws JsonProcessingException {
        List<Coin> coin = coinService.getTreadingCoins();
//        JsonNode jsonNode = objectMapper.readTree(coin);
        return new ResponseEntity<>(coin, HttpStatus.OK);
    }

    @GetMapping("/{coinId}/chart")
    public ResponseEntity<?> getMarketChart(@PathVariable("coinId") String coinId, @RequestParam("days") Integer days) throws IOException {
        String res = coinService.getMarketChart(coinId, days);
        return new ResponseEntity<>(res, HttpStatus.OK);
    }

    @GetMapping("/search")
    public ResponseEntity<?> searchCoin(@RequestParam("q") String keyword) throws JsonProcessingException {
        String coin = coinService.searchCoin(keyword);
//        JsonNode jsonNode = objectMapper.readTree(coin);
        return new ResponseEntity<>(coin, HttpStatus.OK);
    }

    @GetMapping("/{coinId}")
    public ResponseEntity<?> getById(@PathVariable("coinId")String coinId) {
        Coin coin = coinService.findById(coinId);
        return new ResponseEntity<>(coin, HttpStatus.OK);
    }

    @GetMapping("/{symbol}/getPrice")
    public ResponseEntity<?> getPrice(@PathVariable("symbol") String symbol) throws JsonProcessingException {
        double price = coinService.getCurrentPrice(symbol);
        return new ResponseEntity<>(price, HttpStatus.OK);
    }

    @GetMapping("/details/{coinId}")
    public ResponseEntity<?> getCoinDetails(@PathVariable("coinId")String coinId) throws JsonProcessingException {
        Coin coin = coinService.getCoinDetails(coinId);//with microservicex
//        JsonNode jsonNode = objectMapper.readTree(objectMapper.writeValueAsString(coin));
        return new ResponseEntity<>(coin, HttpStatus.OK);
    }
}