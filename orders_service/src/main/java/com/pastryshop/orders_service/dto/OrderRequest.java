package com.pastryshop.orders_service.dto;

import lombok.Data;

import java.util.List;

@Data
public class OrderRequest {
    public Long userId;
    public List<OrderItemDTO> items;

    public static class OrderItemDTO {
        public Long productId;
        public Integer quantity;
    }
}

