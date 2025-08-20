package com.AI_Chatbox.response;

import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
@Builder
public class ChatReplyRequest {

    private String originalUserPrompt;

    private String functionName;

    private Map<String, Object> functionArgs;
}
