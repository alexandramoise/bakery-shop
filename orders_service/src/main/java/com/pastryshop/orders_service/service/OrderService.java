package com.pastryshop.orders_service.service;

import com.pastryshop.orders_service.client.ProductClient;
import com.pastryshop.orders_service.client.UserClient;
import com.pastryshop.orders_service.dto.*;
import com.pastryshop.orders_service.model.Order;
import com.pastryshop.orders_service.model.OrderItem;
import com.pastryshop.orders_service.repository.OrderItemRepository;
import com.pastryshop.orders_service.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final UserClient userClient;
    private final ProductClient productClient;

    public OrderService(OrderRepository orderRepository, OrderItemRepository orderItemRepository,
                        UserClient userClient, ProductClient productClient) {
        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.userClient = userClient;
        this.productClient = productClient;
    }

    public OrderResponse placeOrder(OrderRequest dto) {
        UserDTO user = userClient.getUserById(dto.userId);

        Order order = new Order();
        order.setUserId(dto.userId);
        order.setOrderDate(LocalDateTime.now());

        List<OrderItem> orderItems = new ArrayList<>();
        double total = 0;

        for (OrderRequest.OrderItemDTO itemDTO : dto.items) {
            ProductDTO product = productClient.getProductById(itemDTO.productId);

            OrderItem item = new OrderItem();
            item.setProductId(product.getId());
            item.setQuantity(itemDTO.quantity);
            item.setUnitPrice(product.getPrice());
            item.setOrder(order);

            total += product.getPrice() * itemDTO.quantity;
            orderItems.add(item);
        }

        order.setItems(orderItems);
        order.setTotalPrice(total);

        Order savedOrder = orderRepository.save(order);
        orderItemRepository.saveAll(orderItems);

        return buildOrderResponse(savedOrder);
    }

    private OrderResponse buildOrderResponse(Order order) {
        OrderResponse response = new OrderResponse();
        response.orderId = order.getId();
        response.userId = order.getUserId();
        response.userName = userClient.getUserById(order.getUserId()).getEmail();
        response.orderDate = order.getOrderDate();
        response.totalPrice = order.getTotalPrice();

        List<OrderResponse.OrderItemResponseDTO> itemDTOs = new ArrayList<>();

        for (OrderItem item : order.getItems()) {
            ProductDTO product = productClient.getProductById(item.getProductId());

            OrderResponse.OrderItemResponseDTO dto = new OrderResponse.OrderItemResponseDTO();
            dto.productId = product.getId();
            dto.productName = product.getName();
            dto.unitPrice = item.getUnitPrice();
            dto.quantity = item.getQuantity();

            itemDTOs.add(dto);
        }

        response.items = itemDTOs;
        return response;
    }

    public List<OrderResponse> getOrders() {
        List<Order> orders = orderRepository.findAll();
        List<OrderResponse> responses = new ArrayList<>();

        for (Order order : orders) {
            responses.add(buildOrderResponse(order));
        }

        return responses;
    }

    public List<OrderResponse> getCustomerOrders(Long userId) {
        List<Order> orders = orderRepository.findAllByUserId(userId);
        List<OrderResponse> responses = new ArrayList<>();

        for (Order order : orders) {
            responses.add(buildOrderResponse(order));
        }

        return responses;
    }
}


