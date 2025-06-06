package com.pastryshop.users_service.controller;

import com.pastryshop.users_service.dto.RegisterRequest;
import com.pastryshop.users_service.model.User;
import com.pastryshop.users_service.service.UserService;
import com.pastryshop.users_service.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserService userService;
    @Autowired private AuthenticationManager authManager;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private UserDetailsService userDetailsService;

    @PostMapping("/register")
    public String register(@RequestBody RegisterRequest user) {
        userService.register(user);
        return "Utilizator înregistrat cu succes!";
    }

    @PostMapping("/add-admin")
    public String addAdmin(@RequestBody RegisterRequest user) {
        userService.addAdmin(user);
        return "Admin înregistrat cu succes!";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user) {
        authManager.authenticate(new UsernamePasswordAuthenticationToken(
                user.getUsername(), user.getPassword()));

        System.out.println("LOGIN: " + user.getUsername());

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        return jwtUtil.generateToken(userDetails);
    }
}

