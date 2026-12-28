package com.jobbridge.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public class ProfileDtos {

    public record UpdateProfileRequest(
        @NotBlank(message = "Full name is required") @Size(max = 120) String fullName,
        @NotBlank(message = "Mobile number is required") @Size(max = 30) String mobileNumber,
        @NotBlank(message = "City is required") @Size(max = 100) String city,
        @NotBlank(message = "Qualification is required") @Size(max = 150) String qualification,
        @NotBlank(message = "Skills are required") @Size(max = 400) String skills,
        @NotBlank(message = "Experience level is required") @Size(max = 60) String experienceLevel
    ) {}

    public record ResumeSummary(
        Long id,
        String originalFileName,
        long fileSize,
        Instant uploadedAt
    ) {}

    public record ProfileResponse(
        Long userId,
        String fullName,
        String email,
        String mobileNumber,
        String city,
        String qualification,
        String skills,
        String experienceLevel,
        ResumeSummary activeResume,
        Instant createdAt
    ) {}
}
