package com.AI_Chatbox.service;

import com.AI_Chatbox.model.Coin;
import com.fasterxml.jackson.core.JsonProcessingException;


public interface ChatBoxService {

    String getCoinDetails(String prompt) throws Exception;

    String simpleChat(String prompt);

    Coin makeApiRequest(String coin) throws JsonProcessingException;

}
