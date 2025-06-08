package com.pastryshop.orders_service.dto;

import lombok.Data;

import java.time.LocalDateTime;

import java.time.LocalDateTime;
import java.util.List;

@Data
public class OrderResponse {
    public Long orderId;
    public Long userId;
    public String userName;
    public LocalDateTime orderDate;
    public Double totalPrice;
    public List<OrderItemResponseDTO> items;

    public static class OrderItemResponseDTO {
        public Long productId;
        public String productName;
        public Integer quantity;
        public Double unitPrice;
    }
}


