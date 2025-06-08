package com.pastryshop.products_service.service;

import com.pastryshop.products_service.dto.ProductRequestDTO;
import com.pastryshop.products_service.dto.ProductResponseDTO;
import com.pastryshop.products_service.model.Product;
import com.pastryshop.products_service.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<ProductResponseDTO> findById(Long id) {
        Optional<Product> product =  productRepository.findById(id);
        if(product.isPresent()) {
            ProductResponseDTO productDTO = new ProductResponseDTO();
            productDTO.setId(product.get().getId());
            productDTO.setName(product.get().getName());
            productDTO.setPrice(product.get().getPrice());
            productDTO.setDescription(product.get().getDescription());
            return Optional.of(productDTO);
        } else {
            return Optional.empty();
        }
    }

    public Product addProduct(ProductRequestDTO productDTO) {
        Product product = new Product();
        product.setName(productDTO.getName());
        product.setPrice(productDTO.getPrice());
        product.setDescription(productDTO.getDescription());
        Product saved =  productRepository.save(product);
        return saved;
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public Product updateProduct(Long id, ProductRequestDTO newProductData) {
        return productRepository.findById(id)
                .map(product -> {
                    product.setName(newProductData.getName());
                    product.setDescription(newProductData.getDescription());
                    product.setPrice(newProductData.getPrice());
                    return productRepository.save(product);
                })
                .orElseThrow(() -> new RuntimeException("Product not found with id " + id));
    }
}

