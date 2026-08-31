package io.github.cupokki.chatkiosk26.order.dto;

import java.util.Map;

public class OrderChatDto {
    public record SearchMenuInput(
            Long chatId,
            String keyword
    ) {}

    public record UpdateItemInput(
            Long chatId,
            Long menuId, Long delta
    ) {}

    public record OrderAiResponse(String aiMessage, Map<Long, Long> currentCartItems) {}

    public record MenuSearchResponse(Long menuId, String menuName, int price, boolean available) {}

    public record ChatRequest(String message) {}
}
