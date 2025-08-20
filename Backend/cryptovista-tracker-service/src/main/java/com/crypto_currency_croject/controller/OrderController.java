package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.Coin;
import com.crypto_currency_croject.model.Order;
import com.crypto_currency_croject.model.OrderType;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.request.CreateOrderReq;
import com.crypto_currency_croject.service.CoinService;
import com.crypto_currency_croject.service.OrderService;
import com.crypto_currency_croject.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private UserService userService;

    @Autowired
    private CoinService coinService;

    @PostMapping("/pay")
    public ResponseEntity<?> payOrderPayment(@RequestHeader(JWT_HEADER) String jwt, @RequestBody CreateOrderReq req) throws Exception {
        User user = userService.findUserByJwt(jwt);
        Coin coin = coinService.findById(req.getCoinId());

        Order order = orderService.processOrder(coin, req.getQuantity(), req.getOrderType(),user);
        System.out.println("success" + order.getOrderType() + ", order money: " + order.getPrice());
        return new ResponseEntity<>(order, HttpStatus.OK);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<?> getOrderById(@RequestHeader(JWT_HEADER) String jwt, @PathVariable("orderId") Long orderId) throws Exception {
        User user = userService.findUserByJwt(jwt);

        Order order = orderService.orderGetById(orderId);
        if(!order.getUser().getId().equals(user.getId())) throw new Exception("orderId not match");
        return new ResponseEntity<>(order, HttpStatus.OK);
    }

    @GetMapping()
    public ResponseEntity<?> getAllOrderFromUser(@RequestHeader(JWT_HEADER) String jwt,
                                                 @RequestParam(required = false) OrderType order_type,
                                                 @RequestParam(required = false) String asset_symbol
    ) throws Exception {
        Long userId = userService.findUserByJwt(jwt).getId();
        List<Order> orders = orderService.getAllOrderOfUser(userId, order_type, asset_symbol);
        return new ResponseEntity<>(orders, HttpStatus.OK);
    }
}
