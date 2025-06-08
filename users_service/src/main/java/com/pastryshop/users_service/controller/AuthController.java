package com.pastryshop.users_service.controller;

import com.pastryshop.users_service.dto.RegisterRequest;
import com.pastryshop.users_service.model.User;
import com.pastryshop.users_service.service.UserService;
import com.pastryshop.users_service.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.*;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserService userService;
    @Autowired private AuthenticationManager authManager;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private UserDetailsService userDetailsService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterRequest user) {
        userService.register(user);
        return ResponseEntity.ok().body("Utilizator înregistrat cu succes!");
    }

    @PostMapping("/add-admin")
    public ResponseEntity<String> addAdmin(@RequestBody RegisterRequest user) {
        userService.addAdmin(user);
        return ResponseEntity.ok().body("Admin înregistrat cu succes!");
    }

    @PostMapping("/login")
    public Map<String, String> login(@RequestBody User user) {
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getUsername(), user.getPassword())
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        String token = jwtUtil.generateToken(userDetails);

        return Map.of("token", token);
    }

    @GetMapping("/get-role")
    public ResponseEntity<String> getRole(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        return ResponseEntity.ok().body(userService.getUserRole(jwtUtil.extractUsername(token)));
    }

    @GetMapping("/user-id")
    public ResponseEntity<Long> getUserId(@RequestHeader("Authorization") String authHeader) {
        String token = authHeader.replace("Bearer ", "");
        return ResponseEntity.ok().body(userService.getUserId(jwtUtil.extractUsername(token)));
    }
}

