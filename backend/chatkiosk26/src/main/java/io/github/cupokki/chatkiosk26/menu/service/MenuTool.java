package io.github.cupokki.chatkiosk26.menu.service;

import io.github.cupokki.chatkiosk26.menu.repository.MenuRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class MenuTool {

    private final MenuRepository menuRepository;

    @Tool(description =
            "Search current Store Menu by specific menu name"
    )
    public String getMenuByName(
            @ToolParam(description =
                "The exact or partial name of the menu to search for (e.g., 'Americano', 'Latte', 아메리카노, 라떼)"
            ) String menuName
    ) {
        var menu = menuRepository.findByName(menuName)
                .orElse(null);
        if (menu == null) {
            // TODO: to Entity
            return "{\"error\": \"Menu '" + menuName + "' not found in the current store.\"}";
        } else {
            return "{\"found_menus\" : \"[ " + menuName + "]\"}";
        }

    }
}
