package com.crypto_currency_croject.controller;

import com.crypto_currency_croject.response.ApiRes;
import com.crypto_currency_croject.response.PromptBody;
import com.crypto_currency_croject.service.CoinService;
import com.fasterxml.jackson.core.JsonProcessingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/chatbot")
public class ChatbotController {

    @Autowired
    private CoinService coinService;

    @PostMapping("/chat")
    public ResponseEntity<?> makeChatResponse(@RequestBody PromptBody prompt) throws JsonProcessingException {
        String reply = coinService.getChatResponse(prompt);
        System.out.println(reply);
        ApiRes res = new ApiRes();
        res.setMessage(reply);
        return new ResponseEntity<>(res, HttpStatus.OK);
    }

}
