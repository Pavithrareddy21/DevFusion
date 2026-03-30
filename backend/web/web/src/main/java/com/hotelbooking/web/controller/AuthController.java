package com.hotelbooking.web.controller;

import com.hotelbooking.web.dto.request.LoginRequest;
import com.hotelbooking.web.dto.request.RegisterRequest;
import com.hotelbooking.web.dto.response.AuthResponse;
import com.hotelbooking.web.entity.User;
import com.hotelbooking.web.security.CustomUserDetails;
import com.hotelbooking.web.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public User me(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return authService.getCurrentUser(userDetails.getUsername());
    }
}
