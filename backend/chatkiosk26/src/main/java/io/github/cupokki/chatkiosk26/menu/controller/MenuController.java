package io.github.cupokki.chatkiosk26.menu.controller;

import io.github.cupokki.chatkiosk26.category.dto.CategoryDto;
import io.github.cupokki.chatkiosk26.menu.dto.MenuDto;
import io.github.cupokki.chatkiosk26.menu.service.MenuService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@RequiredArgsConstructor
@Slf4j
public class MenuController {

    private final MenuService menuService;

    /**
     * 매장별 메뉴 목록 조회
     * @param storeId
     * @return
     */
    @GetMapping("/stores/{storeId:[0-9]+}/menus")
    public ResponseEntity<?> getMenus(@PathVariable Long storeId) {
        var res = menuService.getStoreMenus(storeId);
        return ResponseEntity.ok(res);
    }


    /**
     * 신규 메뉴 등록
     * @param storeId
     * @return
     */
    @PostMapping("/admin/stores/{storeId:[0-9]+}/categories")
    public ResponseEntity<?> createMenu(@PathVariable String storeId, @RequestBody MenuDto.RegisterRequest request) {
        var menuId = menuService.registerMenu(storeId, request);
        return ResponseEntity.ok(menuId);
    }

}
