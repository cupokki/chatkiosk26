package io.github.cupokki.chatkiosk26.chat.repository;

import io.github.cupokki.chatkiosk26.chat.ChatContext;

import java.util.Optional;

public interface ChatContextRepository {

    ChatContext save(ChatContext context);

    Optional<ChatContext> findById(String chatRoomId);

    void deleteById(String chatRoomId);
}
