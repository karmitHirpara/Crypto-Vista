package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.*;

import java.util.List;

public interface OrderService {

    Order createOrder(User user, OrderItem orderItem, OrderType orderType);

    Order orderGetById(Long orderId);

    List<Order> getAllOrderOfUser(Long userId, OrderType orderType, String assetSymbol);

    Order processOrder(Coin coin, double quantity, OrderType orderType, User user) throws Exception;

    OrderItem createOrderItem(Coin coin, double quantity, double buyPrice, double sellPrice);



}
