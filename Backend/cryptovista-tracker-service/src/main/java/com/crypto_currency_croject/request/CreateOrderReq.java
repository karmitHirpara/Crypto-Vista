package com.crypto_currency_croject.request;

import com.crypto_currency_croject.model.OrderType;
import lombok.Data;

@Data
public class CreateOrderReq {

    private String coinId;
    private double quantity;
    private OrderType orderType;

}
