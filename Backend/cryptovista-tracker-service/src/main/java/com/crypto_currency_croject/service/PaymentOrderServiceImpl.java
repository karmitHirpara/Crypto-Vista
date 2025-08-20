package com.crypto_currency_croject.service;

import com.crypto_currency_croject.model.PaymentOrder;
import com.crypto_currency_croject.model.PaymentOrderStatus;
import com.crypto_currency_croject.model.PaymentMethod;
import com.crypto_currency_croject.model.User;
import com.crypto_currency_croject.repo.OrderRepo;
import com.crypto_currency_croject.repo.PaymentOrderRepo;
import com.crypto_currency_croject.response.PaymentRes;
import com.razorpay.Payment;
import com.razorpay.PaymentLink;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.stripe.Stripe;
import com.stripe.exception.StripeException;
import com.stripe.model.checkout.Session;
import com.stripe.param.checkout.SessionCreateParams;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class PaymentOrderServiceImpl implements PaymentOrderService {

    @Autowired
    private PaymentOrderRepo paymentOrderRepo;

    @Value("${stripe.api.key}")
    private String stripeSecretKey;

    @Value("${razorpay.api.key}")
    private String apiKey;

    @Value("${razorpay.api.secret}")
    private String apiSecretKey;

    @Autowired
    private OrderRepo orderRepo;

    @Override
    public PaymentOrder createPayment(User user, Long amount, PaymentMethod paymentMethod) {
        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setUser(user);
        paymentOrder.setAmount(amount);
        paymentOrder.setPaymentMethod(paymentMethod);
        paymentOrder.setPaymentOrderStatus(PaymentOrderStatus.PEDING);
        return paymentOrderRepo.save(paymentOrder);
    }

    @Override
    public PaymentOrder getPaymentOrderById(Long id) {
        return paymentOrderRepo.findById(id).orElseThrow(()->new RuntimeException("payment Order not found"));
    }

    @Override
    public boolean proccedPaymentOrder(PaymentOrder paymentOrder, String paymentId) throws RazorpayException {
        if(paymentOrder == null){
            paymentOrder.setPaymentOrderStatus(PaymentOrderStatus.PEDING);
        }
        if(paymentOrder.getPaymentOrderStatus().equals(PaymentOrderStatus.PEDING)){
            if(paymentOrder.getPaymentMethod().equals(PaymentMethod.RAZORPAY)){
                RazorpayClient razorpayClient = new RazorpayClient(apiKey, apiSecretKey);
                Payment payment = razorpayClient.payments.fetch(paymentId);

                Integer amount = payment.get("amount");
                String status = payment.get("status");

                if(status.equals("captured")){
                    paymentOrder.setPaymentOrderStatus(PaymentOrderStatus.SUCCESS);
                    return true;
                }
                paymentOrder.setPaymentOrderStatus(PaymentOrderStatus.FAILED);
                paymentOrderRepo.save(paymentOrder);
                return false;
            }
            paymentOrder.setPaymentOrderStatus(PaymentOrderStatus.SUCCESS);
            paymentOrderRepo.save(paymentOrder);
            return true;
        }
        return false;
    }

    @Override
    public PaymentRes createRazorPayPaymentLink(User user, Long amount, Long orderId) throws RazorpayException {
        amount = amount*100;

        RazorpayClient razorpayClient = new RazorpayClient(apiKey, apiSecretKey);

        JSONObject paymnetLinkReq = new JSONObject();
        paymnetLinkReq.put("amount", amount);
        paymnetLinkReq.put("currency", "INR");

        JSONObject customer = new JSONObject();
        customer.put("fname", user.getFName());
        customer.put("lname", user.getLName());
        customer.put("email", user.getEmail());

        paymnetLinkReq.put("customer", customer);
        paymnetLinkReq.put("reminder_enable", true);

        paymnetLinkReq.put("callback_url", "http://localhost:5173/wallet?order_id="+orderId);
        paymnetLinkReq.put("callback_method", "get");

        PaymentLink paymentLink = razorpayClient.paymentLink.create(paymnetLinkReq);

        PaymentRes res = new PaymentRes();
        res.setPayment_url(paymentLink.get("short_url"));
        return res;
    }

    @Override
    public PaymentRes createStripePaymentLink(User user, Long amount, Long orderId) throws StripeException {
        Stripe.apiKey = stripeSecretKey;

        SessionCreateParams params = SessionCreateParams.builder()
                .addPaymentMethodType(SessionCreateParams.PaymentMethodType.CARD)
                .setMode(SessionCreateParams.Mode.PAYMENT)
                .setSuccessUrl("http://localhost:5173/wallet?order_id="+orderId)
                .setCancelUrl("http://localhost:5173/payment_cancel")
                .addLineItem(SessionCreateParams.LineItem.builder()
                        .setQuantity(1L)
                        .setPriceData(SessionCreateParams.LineItem.PriceData.builder()
                                .setCurrency("usd")
                                .setUnitAmount(amount*100)
                                .setProductData(SessionCreateParams
                                        .LineItem
                                        .PriceData
                                        .ProductData
                                        .builder()
                                        .setName("Topup wallet")
                                        .build())
                                .build())
                        .build())
                .build();

        Session session =  Session.create(params);
        System.out.println("session: "+ session);
        PaymentRes res = new PaymentRes();
        res.setPayment_url(session.getUrl());
        return res;
    }
}
