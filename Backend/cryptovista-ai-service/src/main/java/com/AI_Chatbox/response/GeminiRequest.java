package com.AI_Chatbox.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class GeminiRequest {

    private String prompt;

    private FunctionDeclaration functionDeclaration;
}
