package io.github.cupokki.chatkiosk26.store.service;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class StoreChatbotService {

    private final ChatClient chatClient;;

    public String chat(String chatId, String userMessage) {
        String context = "SOMETHING FROM RAG, MEMONRY";
        return chatClient.prompt()
                .user(u -> u.text("")
//                        .param("message")
//                        .param("context")
                )
//                .advisors(a->a.param())
                .call()
                .content();
    }
}
