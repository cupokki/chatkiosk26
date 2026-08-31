package io.github.cupokki.chatkiosk26.order.dto;

import java.util.List;

public record OrderCache(
        Long storeId,
        List<OrderItemCache> menus,
        List<String> dialogue
) {
}

