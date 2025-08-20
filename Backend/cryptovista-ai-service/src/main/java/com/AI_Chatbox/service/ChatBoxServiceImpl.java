package com.AI_Chatbox.service;

import com.AI_Chatbox.model.Coin;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ChatBoxServiceImpl implements ChatBoxService {

    @Value("${groq.api.key}")
    private String groqApiKey;

    @Autowired
    private ObjectMapper objectMapper;

    @Value("${api.url}")
    private String coinApiUrl;

    private static final String GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

    private final String SERVER_URL = "http://localhost:8081/coins/details/";

    @Override
    public String getCoinDetails(String prompt) throws JsonProcessingException {
        try {
            // Step 1 → Detect currency name from prompt
            String currencyName = detectCurrencyName(prompt);
            if (currencyName == null || currencyName.isEmpty()) {
                return simpleChat(prompt); // fallback
            }

            // Step 2 → Fetch coin details from microservice
            Coin coinData = makeApiRequest(currencyName);
            if (coinData == null) {
                return "Sorry, I couldn't find details for " + currencyName;
            }

            // Step 3 → Format final reply with Groq
            return formatFinalReply(prompt, coinData);

        } catch (Exception e) {
            e.printStackTrace();
            return "Sorry, I couldn't process your request.";
        }
    }

    // === Step 1: Detect currencyName using Groq ===
    private String detectCurrencyName(final String prompt) {
        try {
            String systemPrompt = """
You are an intelligent cryptocurrency assistant.

Your primary role:
1. Detect the cryptocurrency name from the user's query, even if it has spelling mistakes.
2. Correct spelling mistakes (e.g., "bitcion" → "Bitcoin", "ondo" → "Ondo").
3. If multiple coins are mentioned, pick the most relevant one based on context.
4. Always return a strict JSON response in this format:
   {"currencyName": "<exact_coin_name>"}
   Example: {"currencyName": "Bitcoin"}
5. If no valid coin is detected, return:
   {"currencyName": null}

Rules:
- Only return JSON. No extra text or explanation.
- Coin names must exactly match your known cryptocurrency database.
- Ignore unrelated words, stock names, or fake coins.

""";


            JSONObject reqBody = new JSONObject()
                    .put("model", "llama-3.3-70b-versatile")
                    .put("messages", new JSONArray()
                            .put(new JSONObject().put("role", "system").put("content", systemPrompt))
                            .put(new JSONObject().put("role", "user").put("content", prompt))
                    );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(groqApiKey);

            RestTemplate restTemplate = new RestTemplate();
            ResponseEntity<String> response = restTemplate.exchange(GROQ_API_URL, HttpMethod.POST,
                    new HttpEntity<>(reqBody.toString(), headers), String.class);

            JSONObject resJson = new JSONObject(response.getBody());
            String jsonText = resJson.getJSONArray("choices")
                    .getJSONObject(0)
                    .getJSONObject("message")
                    .getString("content")
                    .trim();

            JSONObject jsonOutput = new JSONObject(jsonText);
            String currencyName = jsonOutput.optString("currencyName", null).toLowerCase();
            return currencyName;

        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    // === Step 2: Call coin microservice ===
    @Override
    public Coin makeApiRequest(String currencyName) throws JsonProcessingException {
        String url = SERVER_URL + currencyName;
        RestTemplate restTemplate = new RestTemplate();
        return restTemplate.getForObject(url, Coin.class);
    }

    // === Step 3: Send Coin data + prompt to Groq for final reply ===
    private String formatFinalReply(String prompt, Coin coinData) throws JsonProcessingException {
        try {
            String systemPrompt = """
    You are a helpful cryptocurrency assistant.
    The following JSON contains coin details from a trusted API.
    Use it to answer the user's question clearly, concisely, and naturally.
    Always respond in short form using valuable, relevant terms without unnecessary words.
    """;


            String coinJson = objectMapper.writeValueAsString(coinData);

            JSONObject reqBody = new JSONObject()
                    .put("model", "llama-3.3-70b-versatile")
                    .put("messages", new JSONArray()
                            .put(new JSONObject().put("role", "system").put("content", systemPrompt))
                            .put(new JSONObject().put("role", "user").put("content", prompt))
                            .put(new JSONObject().put("role", "assistant").put("content",
                                    "Coin Data: " + coinJson))
                    );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(groqApiKey);

            RestTemplate restTemplate = new RestTemplate();
            ResponseEntity<String> response = restTemplate.exchange(GROQ_API_URL, HttpMethod.POST,
                    new HttpEntity<>(reqBody.toString(), headers), String.class);

            JSONObject resJson = new JSONObject(response.getBody());
            return resJson.getJSONArray("choices")
                    .getJSONObject(0)
                    .getJSONObject("message")
                    .getString("content")
                    .replace("**", "")
                    .trim();

        } catch (Exception e) {
            e.printStackTrace();
            return "I couldn't prepare a detailed reply.";
        }
    }

    // === Fallback: normal chat ===
    @Override
    public String simpleChat(String prompt) {
        try {
            JSONObject reqBody = new JSONObject()
                    .put("model", "llama-3.3-70b-versatile")
                    .put("messages", new JSONArray()
                            .put(new JSONObject().put("role", "user").put("content", prompt))
                    );

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.setBearerAuth(groqApiKey);

            RestTemplate restTemplate = new RestTemplate();
            ResponseEntity<String> response = restTemplate.exchange(GROQ_API_URL, HttpMethod.POST,
                    new HttpEntity<>(reqBody.toString(), headers), String.class);

            JSONObject resJson = new JSONObject(response.getBody());
            return resJson.getJSONArray("choices")
                    .getJSONObject(0)
                    .getJSONObject("message")
                    .getString("content")
                    .replace("**", "")
                    .trim();

        } catch (Exception e) {
            e.printStackTrace();
            return "Error contacting AI service: " + e.getMessage();
        }
    }
}
