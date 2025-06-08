package com.pastryshop.users_service.service;

import com.pastryshop.users_service.dto.RegisterRequest;
import com.pastryshop.users_service.model.Role;
import com.pastryshop.users_service.model.User;
import com.pastryshop.users_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder encoder;

    public User register(RegisterRequest registerRequest) {
        User newUser = new User();
        newUser.setUsername(registerRequest.getUsername());
        newUser.setPassword(encoder.encode(registerRequest.getPassword()));
        newUser.setRole(Role.valueOf("CUSTOMER"));
        return userRepo.save(newUser);
    }

    public User addAdmin(RegisterRequest registerRequest) {
        User newUser = new User();
        newUser.setUsername(registerRequest.getUsername());
        newUser.setPassword(encoder.encode(registerRequest.getPassword()));
        newUser.setRole(Role.valueOf("ADMIN"));
        return userRepo.save(newUser);
    }

    public Optional<User> findByUsername(String username) {
        return userRepo.findByUsername(username);
    }

    public Optional<User> findById(Long id) {
        return userRepo.findById(id);
    }

    public String getUserRole(String email) {
        return userRepo.findByUsername(email).get().getRole().toString();
    }

    public Long getUserId(String email) {
        return userRepo.findByUsername(email).get().getId();
    }
}

