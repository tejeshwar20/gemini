package com.gemini.gemini.service;

import org.springframework.ai.chat.model.ChatResponse;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.google.genai.GoogleGenAiChatModel;
import org.springframework.ai.google.genai.GoogleGenAiChatOptions;
import org.springframework.stereotype.Service;

@Service
public class GeminiService {

    private final GoogleGenAiChatModel chat;

    public GeminiService(GoogleGenAiChatModel chat) {
        this.chat = chat;
    }

    public String ask(String message) {
        ChatResponse response = chat.call(
            new Prompt(
                message,
                GoogleGenAiChatOptions.builder()
                    .temperature(0.4)
                    .build()
            )
        );
        return response.getResult().getOutput().getText();
    }
}
