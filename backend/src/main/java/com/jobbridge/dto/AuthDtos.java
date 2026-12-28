package com.jobbridge.dto;

import com.jobbridge.domain.enums.RoleName;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public class AuthDtos {

    public record LoginRequest(
        @NotBlank(message = "Email is required") @Email(message = "Valid email address is required") String email,
        @NotBlank(message = "Password is required") String password
    ) {}

    public record RegisterRequest(
        @NotBlank(message = "Full name is required") @Size(max = 120) String fullName,
        @NotBlank(message = "Email is required") @Email(message = "Valid email address is required") @Size(max = 150) String email,
        @NotBlank(message = "Mobile number is required") @Size(max = 30) String mobileNumber,
        @NotBlank(message = "Password is required") @Size(min = 6, max = 100, message = "Password must be at least 6 characters") String password,
        @NotBlank(message = "Confirm password is required") String confirmPassword,
        @NotBlank(message = "City is required") @Size(max = 100) String city,
        @NotBlank(message = "Qualification is required") @Size(max = 150) String qualification,
        @NotBlank(message = "Skills are required") @Size(max = 400) String skills
    ) {}

    public record ForgotPasswordRequest(
        @NotBlank(message = "Email is required") @Email(message = "Valid email is required") String email
    ) {}

    public record ResetPasswordRequest(
        @NotBlank(message = "Reset token is required") String token,
        @NotBlank(message = "New password is required") @Size(min = 6, max = 100) String newPassword
    ) {}

    public record AuthUserView(
        Long userId,
        String fullName,
        String email,
        RoleName role,
        String city
    ) {}

    public record AuthResponse(
        String accessToken,
        long expiresInSeconds,
        AuthUserView user
    ) {}

    public record ForgotPasswordResponse(
        String message,
        String resetToken,
        Instant expiresAt
    ) {}
}
