package com.pastryshop.orders_service.controller;

import com.pastryshop.orders_service.dto.OrderRequest;
import com.pastryshop.orders_service.dto.OrderResponse;
import com.pastryshop.orders_service.service.OrderService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public OrderResponse createOrder(@RequestBody OrderRequest request) {
        return service.placeOrder(request);
    }

    @GetMapping
    public List<OrderResponse> getAllOrders() {
        return service.getOrders();
    }
}

