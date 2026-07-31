package com.example.DigitalLoanProcessing.service;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.DigitalLoanProcessing.dto.LoginRequest;
import com.example.DigitalLoanProcessing.entity.User;
import com.example.DigitalLoanProcessing.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository,
                       PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Register User
    public User registerUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    // Login User
    public User loginUser(LoginRequest loginRequest) {

        Optional<User> optionalUser =
                userRepository.findByEmail(loginRequest.getEmail());

        if (optionalUser.isPresent()) {

            User user = optionalUser.get();

            if (passwordEncoder.matches(
                    loginRequest.getPassword(),
                    user.getPassword())) {

                return user;
            }
        }

        return null;
    }
}