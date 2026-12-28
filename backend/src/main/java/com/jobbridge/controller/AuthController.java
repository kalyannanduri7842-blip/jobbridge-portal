package com.jobbridge.controller;

import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.AuthDtos.*;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.AuthService;
import jakarta.validation.Valid;
import java.util.Map;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ApiResponse<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ApiResponse.ok("Registration successful", authService.registerJobSeeker(request, false));
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        return ApiResponse.ok("Login successful", authService.login(request));
    }

    @PostMapping("/logout")
    public ApiResponse<Map<String, String>> logout() {
        return ApiResponse.ok("Logged out successfully", Map.of("status", "LOGGED_OUT"));
    }

    @PostMapping("/forgot-password")
    public ApiResponse<ForgotPasswordResponse> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        return ApiResponse.ok("Reset request processed", authService.forgotPassword(request));
    }

    @PostMapping("/reset-password")
    public ApiResponse<Map<String, String>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        authService.resetPassword(request);
        return ApiResponse.ok("Password updated successfully", Map.of("status", "UPDATED"));
    }

    @GetMapping("/me")
    public ApiResponse<AuthUserView> me(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Authenticated user", authService.getCurrentUser(principal.getUserId()));
    }
}
