package com.pastryshop.orders_service.controller;

import com.pastryshop.orders_service.dto.OrderRequest;
import com.pastryshop.orders_service.dto.OrderResponse;
import com.pastryshop.orders_service.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(originPatterns = "http://localhost:[*]")
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public OrderResponse createOrder(@RequestBody OrderRequest request) {
        return service.placeOrder(request);
    }

    @GetMapping("/{userId}")
    public List<OrderResponse> getCustomerOrders(@PathVariable Long userId) {
        return service.getCustomerOrders(userId);
    }

    @GetMapping
    public List<OrderResponse> getAllOrders() {
        return service.getOrders();
    }
}

