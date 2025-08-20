package com.crypto_currency_croject.response;

import com.crypto_currency_croject.model.Coin;
import lombok.Data;

@Data
public class WatchListRes {

    private Coin coin;
    private boolean isSaved;
}
