package com.AI_Chatbox.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.util.Map;

@Data
//@Builder
@AllArgsConstructor
public class FunctionDeclaration {

    private String name;

    private String description;

    private Map<String, String> parameters;
}
