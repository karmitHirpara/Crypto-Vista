package com.AI_Chatbox.response;

import lombok.Data;

@Data
public class FunctionCall {

    private String name;
    private Args args;
}
