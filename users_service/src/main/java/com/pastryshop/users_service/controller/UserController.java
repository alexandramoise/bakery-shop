package com.pastryshop.users_service.controller;

import com.pastryshop.users_service.dto.UserDTO;
import com.pastryshop.users_service.model.User;
import com.pastryshop.users_service.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/users")
public class UserController {
    @Autowired
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        Optional<User> user = userService.findById(id);
        if(user.isPresent()) {
            UserDTO result = new UserDTO();
            result.setId(user.get().getId());
            result.setEmail(user.get().getUsername());
            result.setName(user.get().getUsername());
            return ResponseEntity.ok(result);
        } else
            return ResponseEntity.notFound().build();
        }
    }
