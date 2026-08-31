package io.github.cupokki.chatkiosk26.order.dto;

import java.math.BigDecimal;

public record OrderItemCache (
        Long menuId,
        BigDecimal price,
        Long quantity
) {
}

