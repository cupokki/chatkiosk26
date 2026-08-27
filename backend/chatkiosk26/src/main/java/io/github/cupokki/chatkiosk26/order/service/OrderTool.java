package io.github.cupokki.chatkiosk26.order.service;

import io.github.cupokki.chatkiosk26.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.ai.tool.annotation.ToolParam;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class OrderTool {

    private final OrderRepository orderRepository;

    @Tool(description = "Update order session.")
    public String addOrderItem(
            @ToolParam(
                    description = "Current order Session id."
            ) Long orderId,
            @ToolParam(
                    description = "Specific menu id."
            ) String menuId,
            @ToolParam(
                    description = "Order Item amount that You want to change.(It can be negative value or positive value)"
            ) Long delta
    ) {
        return "";
    }
}
