package com.AI_Chatbox.response;

import lombok.Builder;
import lombok.Data;

import java.util.List;
import java.util.Optional;

@Data
@Builder
public class GeminiResponse {

    private List<Candidate> candidates;

    public Optional<String> getBestTextReply() {
        return candidates.stream()
                .map(Candidate::getContent)
                .map(Content::getText)
                .findFirst();
    }
}
