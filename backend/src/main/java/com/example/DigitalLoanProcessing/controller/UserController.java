package com.example.DigitalLoanProcessing.controller;

import com.example.DigitalLoanProcessing.dto.LoginRequest;
import com.example.DigitalLoanProcessing.entity.User;
import com.example.DigitalLoanProcessing.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Register
    @PostMapping
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(user);
    }

    // Login
    @PostMapping("/login")
    public User loginUser(@RequestBody LoginRequest loginRequest) {

        User user = userService.loginUser(loginRequest);

        if (user == null) {
            throw new RuntimeException("Invalid Email or Password");
        }

        return user;
    }

}