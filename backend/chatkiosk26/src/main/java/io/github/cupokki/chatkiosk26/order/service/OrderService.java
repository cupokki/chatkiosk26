package io.github.cupokki.chatkiosk26.order.service;

import io.github.cupokki.chatkiosk26.order.dto.OrderDto;
import io.github.cupokki.chatkiosk26.order.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;

    /** 주문 단건 상세조회 */
    public OrderDto.OrderResponse getOrderDetails(Long orderId) {
        return orderRepository.findOrderById(orderId)
                .orElseThrow(()-> new RuntimeException());
    }


    /** 주문 결제 요청 */
    public void checkout(String storeId, OrderDto.CheckoutRequest request) {
        return;
    }

    /**
     * 기간 매출
     * @param request
     * @return
     */
    public BigDecimal getSalesByPeriod (OrderDto.salesPeriodRequest request) {
        return orderRepository.findTotalSalesByPeriod(request);
    }




}
