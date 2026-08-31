package io.github.cupokki.chatkiosk26.order.service;

import io.github.cupokki.chatkiosk26.menu.repository.MenuRepository;
import io.github.cupokki.chatkiosk26.order.dto.OrderChatDto;
import io.github.cupokki.chatkiosk26.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.model.ToolContext;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Component;

import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
@RequiredArgsConstructor
public class OrderTool {

    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;
    private final Map<String, Map<Long, Long>> localCartStore = new ConcurrentHashMap<>();



    public void clearContext(String conversationId) {
//        chatMemory.clear(conversationId);
//        kioskSessionRepository.deleteByDeviceId(deviceId);
    }

    /**
     * 추가된 메뉴 검색 툴
     */
    @Tool(description = "사용자가 요청한 메뉴 키워드로 현재 매장에서 판매 중인 실제 메뉴 목록을 검색합니다. 메뉴를 장바구니에 담거나 수정하기 전에 반드시 이 도구로 정확한 menuId를 먼저 확인해야 합니다.")
    @Cacheable(value = "order_cache", key = "#input.chatId")
    public OrderChatDto.MenuSearchResponse searchMenus(OrderChatDto.SearchMenuInput input) {
        // QueryDSL이나 Like 검색을 통해 유저 단어가 포함된 활성 메뉴 목록을 RDB에서 실시간 조회
        return menuRepository.findByName(input.keyword()).orElse(null);
    }


    @Tool(description = "현재 주문 장바구니에 특정 메뉴(menuId)의 수량을 추가하거나 변경합니다. 수량을 빼고 싶다면 delta를 음수로 넘기세요. 반드시 searchMenus를 통해 얻은 정확한 menuId를 사용해야 합니다.")
    public String updateOrderItem(OrderChatDto.UpdateItemInput input, ToolContext toolContext) {
        String sessionId = (String) toolContext.getContext().get("conversationId");
        Map<Long, Long> cartItems = localCartStore.computeIfAbsent(sessionId, k -> new ConcurrentHashMap<>());

        long currentQty = cartItems.getOrDefault(input.menuId(), 0L);
        long newQty = currentQty + input.delta();

        if (newQty <= 0) {
            cartItems.remove(input.menuId());
        } else {
            cartItems.put(input.menuId(), newQty);
        }

        return "{\"success\": true, \"message\": \"메모리 장바구니 수량 갱신 완료\"}";
    }
}
