package com.AI_Chatbox.response;

import lombok.Data;

@Data
public class Candidate {
    private Content content;
    private FunctionCall functionCall;
}
