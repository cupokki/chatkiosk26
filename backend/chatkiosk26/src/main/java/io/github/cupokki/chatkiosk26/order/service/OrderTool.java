package io.github.cupokki.chatkiosk26.order.service;

import io.github.cupokki.chatkiosk26.menu.repository.MenuRepository;
import io.github.cupokki.chatkiosk26.order.OrderItem;
import io.github.cupokki.chatkiosk26.order.repository.OrderRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class OrderTool {

    private final OrderRepository orderRepository;
    private final MenuRepository menuRepository;

    @Tool(description = "Update order session.")
    @Transactional
    public String updateOrderItem(
            @ToolParam(
                    description = "Current order Session id."
            ) Long orderId,
            @ToolParam(
                    description = "Specific menu id."
            ) Long menuId,
            @ToolParam(
                    description = "Order Item amount that You want to change.(It can be negative value or positive value)"
            ) Long delta
    ) {
        var order = orderRepository.findById(orderId).orElse(null);
        if(order == null) {
            return "{\"error\": \"not found in the current order.\"}";
        }

        var menu = menuRepository.findById(menuId).orElse(null);
        if (menu == null) {
            return "{\"error\": \"Menu '" + menuId + "' not found in the current store.\"}";
        }
        //TODO: 분기를 직접만들기보단 TOOL을 나눠서 처리 할 것
        var orderItem = OrderItem.builder()
                .quantity(delta)
                .menu(menu)
                .build();

        order.addMenu(orderItem);
//        orderRepository.save(order);

        return "";
    }
}
