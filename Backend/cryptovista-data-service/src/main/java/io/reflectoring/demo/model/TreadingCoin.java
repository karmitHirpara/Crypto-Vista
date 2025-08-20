package io.reflectoring.demo.model;

import lombok.Data;

@Data
public class TreadingCoin {
        private String id;
        private String name;
        private String symbol;
        private int marketCapRank;
        private String large;
        private double priceBtc;
        private double priceUsd;
        private String marketCap;
        private String totalVolume;
        private double price_change_percentage_24h;
}
