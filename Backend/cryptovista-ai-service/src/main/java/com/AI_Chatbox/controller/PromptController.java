package com.AI_Chatbox.controller;

import com.AI_Chatbox.response.PromptBody;
import com.AI_Chatbox.service.ChatBoxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai/chat")
@CrossOrigin("http://localhost:8080")
public class PromptController {

    @Autowired
    private ChatBoxService chatBoxService;

    @PostMapping
    public String makeChatResponse(@RequestBody PromptBody prompt) throws Exception {
        String reply = chatBoxService.getCoinDetails(prompt.getPrompt());
        return reply.replace("*", "");
    }

    @PostMapping("/simple")
    public ResponseEntity<?> simpleChat(@RequestBody PromptBody prompt) {
        String res = chatBoxService.simpleChat(prompt.getPrompt());
        return new ResponseEntity<>(res, HttpStatus.OK);
    }
}


