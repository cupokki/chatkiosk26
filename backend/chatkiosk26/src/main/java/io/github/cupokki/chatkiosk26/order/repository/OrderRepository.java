package io.github.cupokki.chatkiosk26.order.repository;

import io.github.cupokki.chatkiosk26.order.Order;
import io.github.cupokki.chatkiosk26.order.dto.OrderDto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.concurrent.Future;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer>, OrderRepositoryCustom {

    Optional<OrderDto.OrderResponse> findOrderById(Long orderId);

    Optional<Order> findById(Long id);
}
