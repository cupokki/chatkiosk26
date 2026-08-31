package io.github.cupokki.chatkiosk26.menu.repository;

import io.github.cupokki.chatkiosk26.menu.Menu;
import io.github.cupokki.chatkiosk26.menu.dto.MenuDto;
import io.github.cupokki.chatkiosk26.order.dto.OrderChatDto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MenuRepository extends JpaRepository<Menu, Long> {
    List<MenuDto.StoreMenusResponse> findMenusByStoreId(Long storeId);

    Optional<Menu> findByIdAndStoreId (Long id,  Long storeId);

    //TODO : To vector search
    Optional<OrderChatDto.MenuSearchResponse> findByName(String menuName);
}
