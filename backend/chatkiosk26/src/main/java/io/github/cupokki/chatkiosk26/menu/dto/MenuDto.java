package io.github.cupokki.chatkiosk26.menu.dto;

import java.math.BigDecimal;

public class MenuDto {

    public record StoreMenusResponse(
            Long id,
            String name,
            BigDecimal price,
            String description,
//            String categoryId,
//            String categoryName,
//            List<String> tags,
            String imageUrl
    ) {
    }

    public record RegisterRequest (
            String name,
            BigDecimal price,
            String description,
//            String categoryId,
//            List<String> tags
            String imageUrl
    ) {
    }
}
