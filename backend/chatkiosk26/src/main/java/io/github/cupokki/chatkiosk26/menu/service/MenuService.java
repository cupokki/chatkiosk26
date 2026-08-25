package io.github.cupokki.chatkiosk26.menu.service;

import io.github.cupokki.chatkiosk26.menu.Menu;
import io.github.cupokki.chatkiosk26.menu.dto.MenuDto;
import io.github.cupokki.chatkiosk26.menu.repository.MenuRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MenuService {

    private final MenuRepository menuRepository;

    public List<MenuDto.StoreMenusResponse> getStoreMenus(Long storeId) {
        return menuRepository.findMenusByStoreId(storeId);
    }

    @Transactional
    public void deleteMenu(Long storeId, Long menuId) {
        var menu = menuRepository.findByIdAndStoreId(menuId, storeId)
                .orElseThrow(() -> new RuntimeException());

        menu.delete();
    }

    @Transactional
    public Long registerMenu(String storeId, MenuDto.RegisterRequest request) {
        var newMenu = Menu.builder()
                .description(request.description())
                .price(request.price())
//                .category()
                .available(false)
//                .tags()
                .name(request.name())
                .build();

        return menuRepository.save(newMenu).getId();
    }
}
