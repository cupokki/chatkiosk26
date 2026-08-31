package io.github.cupokki.chatkiosk26.chat.repository;

import io.github.cupokki.chatkiosk26.chat.ChatContext;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Repository
public class InMemoryChatContextRepository implements ChatContextRepository {
    private final Map<String, ChatContext> storage = new ConcurrentHashMap<>();

    @Override
    public ChatContext save(ChatContext context) {
        storage.put(String.valueOf(context.id()), context);
        return context;
    }

    @Override
    public Optional<ChatContext> findById(String chatRoomId) {
        return Optional.ofNullable(storage.get(chatRoomId));
    }

    @Override
    public void deleteById(String chatRoomId) {
        storage.remove(chatRoomId);
    }
}
