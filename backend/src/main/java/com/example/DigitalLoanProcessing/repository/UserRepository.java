package com.example.DigitalLoanProcessing.repository;

import com.example.DigitalLoanProcessing.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

}