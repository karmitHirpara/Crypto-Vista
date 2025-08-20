package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.*;
import com.crypto_currency_croject.repo.OrderItemRepo;
import com.crypto_currency_croject.repo.OrderRepo;
import com.crypto_currency_croject.utils.RoundValue;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;

import static com.crypto_currency_croject.utils.RoundValue.Round;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepo orderRepo;

    @Autowired
    private WalletService walletService;

    @Autowired
    private OrderItemRepo orderItemRepo;

    @Autowired
    private AssetService assetService;

    @Override
    public Order createOrder(User user, OrderItem orderItem, OrderType orderType) {
        double price = orderItem.getCoin().getCurrentPrice()*orderItem.getQuantity();

        Order order = new Order();
        order.setUser(user);
        order.setOrderItem(orderItem);
        order.setOrderType(orderType);
        order.setPrice(BigDecimal.valueOf(price));
        order.setTimestamp(LocalDateTime.now());
        order.setStatus(OrderStatus.PENDING);
        return orderRepo.save(order);
    }

    @Override
    public Order orderGetById(Long orderId) {
        return orderRepo.orderGetById(orderId).orElseThrow(()->new UsernameNotFoundException("order not found"));
    }

    @Override
    public List<Order> getAllOrderOfUser(Long userId, OrderType orderType, String assetSymbol) {
        return orderRepo.findByUserId(userId);
    }

    @Override
    @Transactional
    public Order processOrder(Coin coin, double quantity, OrderType orderType, User user) throws Exception {
        if(orderType==OrderType.BUY){
            return buyAsset(coin, quantity, user);
        }else if(orderType==OrderType.SELL){
            return sellAsset(coin, quantity, user);
        }
        throw new Exception("invalid order type");
    }

    @Override
    public OrderItem createOrderItem(Coin coin, double quantity, double buyPrice, double sellPrice) {
        OrderItem orderItem = new OrderItem();
        orderItem.setCoin(coin);

        buyPrice = Round(buyPrice, 3);
        orderItem.setBuyPrice(buyPrice);
        orderItem.setSellPrice(sellPrice);

        quantity = Round(quantity, 3);
        orderItem.setQuantity(quantity);
        return orderItemRepo.save(orderItem);
    }

    @Transactional
    private Order buyAsset(Coin coin, double quantity, User user) {
        if(quantity<=0) throw new RuntimeException("quantity should be >0");

        double butPrice = coin.getCurrentPrice();
        OrderItem orderItem = createOrderItem(coin, quantity, butPrice, 0);
        Order order = createOrder(user, orderItem, OrderType.BUY);
        orderItem.setOrder(order);

        walletService.payOrderPayment(order, user);
        order.setStatus(OrderStatus.SUCCESS);
        order.setOrderType(OrderType.BUY);

        Order saveOrder = orderRepo.save(order);

        //create asset
        Asset asset = assetService.getAssetByUserIdAndCoinId(order.getUser().getId(),
                                                    order.getOrderItem().getCoin().getId());
        if(asset == null){
            asset = assetService.CreateAsset(user, orderItem.getCoin(), orderItem.getQuantity());
        }else {
            asset = assetService.updateAsset(asset.getId(), quantity);
        }

        return saveOrder;

    }

    @Transactional
    private Order sellAsset(Coin coin, double quantity, User user) throws Exception {
        if(quantity<=0) throw new RuntimeException("quantity should be >0");

        Asset assetToSell = assetService.getAssetByUserIdAndCoinId(user.getId(), coin.getId());


        if(assetToSell!=null) {
            double sellPrice = coin.getCurrentPrice();
            double buyPrice = assetToSell.getBuyPrice();

            OrderItem orderItem = createOrderItem(coin, quantity, buyPrice, sellPrice);
            Order order = createOrder(user, orderItem, OrderType.SELL);
            orderItem.setOrder(order);

            if (assetToSell.getQuantity() >= quantity) {
                order.setStatus(OrderStatus.SUCCESS);
                order.setOrderType(OrderType.SELL);
                Order saveOrder = orderRepo.save(order);

                walletService.payOrderPayment(order, user);
                Asset updateAsset = assetService.substractAsset(assetToSell.getId(), quantity);
                if (updateAsset.getQuantity() * coin.getCurrentPrice() <= 1) {
                    assetService.deleteAsset(updateAsset.getId());
                }
                return saveOrder;

            }
            throw new Exception("Insufficient quantity to sell");
        }
        throw new Exception("asset not found");
    }
}
