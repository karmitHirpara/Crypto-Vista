package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.model.*;
import com.crypto_currency_croject.repo.WalletTransactionRepo;
import com.crypto_currency_croject.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

import static com.crypto_currency_croject.confing.JwtConstant.JWT_HEADER;

@RestController
@RequestMapping("/api/wallet")
public class WalletController {

    @Autowired
    private WalletService walletService;

    @Autowired
    private UserService userService;

    @Autowired
    private OrderService orderService;

    @Autowired
    private PaymentOrderService paymentOrderService;

    @Autowired
    private WalletTransactionRepo walletTransactionRepo;

    @GetMapping
    public ResponseEntity<?> getUserWallet(@RequestHeader(JWT_HEADER) String jwt) throws Exception {
        User user = userService.findUserByJwt(jwt);

        Wallet wallet = walletService.getUserWallet(user);
        return new ResponseEntity<>(wallet, HttpStatus .ACCEPTED);
    }

    @PutMapping("/transfer")
    public ResponseEntity<?> walletToWalletTransfer(@RequestHeader(JWT_HEADER) String jwt,
                                                    @RequestParam("email") String email,
                                                    @RequestBody WalletTransaction req) throws Exception {
        User receiverUser = userService.findUserByEmail(email);

        if(receiverUser == null){
            throw new RuntimeException("User not exists");
        }
        User user = userService.findUserByJwt(jwt);
        Wallet receiverWallet = walletService.findWalletByEmail(email);
        Wallet wallet = walletService.walletToWalletTransfer(user, receiverWallet, req.getAmount());

        //save transection
        code(wallet, WalletTransactionType.WALLET_TRANSFER, req.getAmount(),  receiverWallet.getId(), req.getPurpose());

        //form receiver history
        code(receiverWallet, WalletTransactionType.ADD_MONEY, req.getAmount(), user.getId(), req.getPurpose());
        return new ResponseEntity<>(wallet, HttpStatus.OK);
    }

    @PutMapping("/{orderId}/pay")
    public ResponseEntity<?> payOrderPayment(@RequestHeader(JWT_HEADER) String jwt,
                                             @PathVariable("orderId") Long orderId) throws Exception {

        User user = userService.findUserByJwt(jwt);
        Order order = orderService.orderGetById(orderId);
        Wallet wallet = walletService.payOrderPayment(order, user);
        return new ResponseEntity<>(wallet, HttpStatus.OK);
    }

    @PutMapping("/deposite")
    public ResponseEntity<?> addBalanceToWallet(@RequestHeader(JWT_HEADER) String jwt,
                                                    @RequestParam("orderId") Long orderId,
                                                    @RequestParam("paymentId") String paymentId
    ) throws Exception {

//      http://localhost:5173/wallet?order_id=9&razorpay_payment_id=pay_PUDXFqWomMz5sT&razorpay_payment_link_id=plink_PUDWt72qlJjmXR&razorpay_payment_link_reference_id=&razorpay_payment_link_status=paid&razorpay_signature=56c7b9a92d1098d55599cc153e9734aec07b28ef68f42cde53b7de1b1b290616
        User user = userService.findUserByJwt(jwt);


        Wallet wallet = walletService.getUserWallet(user);
        PaymentOrder order = paymentOrderService.getPaymentOrderById(orderId);

        boolean status = paymentOrderService.proccedPaymentOrder(order, paymentId);

        if(wallet.getBalance() == null) wallet.setBalance(BigDecimal.ZERO);
        if(status){
            wallet = walletService.addBalance(wallet, order.getAmount());
            code(wallet, WalletTransactionType.ADD_MONEY, order.getAmount(), orderId, "SELF");
        }
        return new ResponseEntity<>(wallet, HttpStatus.OK);
    }

//    @PutMapping("/withdrawal")
//    public ResponseEntity<?> withDrawalBalance(@RequestHeader(JWT_HEADER) String jwt,
//                                                @RequestParam("orderId") Long orderId,
//                                                @RequestParam("paymentId") String paymentId
//    ) throws Exception {
//
//        User user = userService.findUserByJwt(jwt);
//
//
//        Wallet wallet = walletService.getUserWallet(user);
//        PaymentOrder order = paymentOrderService.getPaymentOrderById(orderId);
//
//        boolean status = paymentOrderService.proccedPaymentOrder(order, paymentId);
//
//        if(wallet.getBalance() == null) wallet.setBalance(BigDecimal.ZERO);
//        if(status){
//            wallet = walletService.addBalance(wallet, order.getAmount());
//            code(wallet, WalletTransactionType.ADD_MONEY, order.getAmount(), orderId, "SELF");
//        }
//        return new ResponseEntity<>(wallet, HttpStatus.OK);
//    }



    private void code(Wallet wallet, WalletTransactionType type, float amount, Long transferId, String purpose) {
        WalletTransaction transaction = new WalletTransaction();
        transaction.setWallet(wallet);
        transaction.setWalletTransactionType(type);
        transaction.setAmount(amount);
        transaction.setTransferId(transferId);
        transaction.setPurpose(purpose);
        walletTransactionRepo.save(transaction);
    }
}
