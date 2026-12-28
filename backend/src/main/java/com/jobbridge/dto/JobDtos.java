package com.jobbridge.dto;

import com.jobbridge.domain.enums.EmploymentType;
import com.jobbridge.domain.enums.JobStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.time.LocalDate;

public class JobDtos {

    public record JobRequest(
        @NotBlank(message = "Job title is required") @Size(max = 160) String title,
        @NotBlank(message = "Company name is required") @Size(max = 150) String companyName,
        @NotBlank(message = "Category is required") @Size(max = 100) String category,
        @NotBlank(message = "Job description is required") @Size(max = 3000) String description,
        @Size(max = 3000) String responsibilities,
        @NotBlank(message = "Job location is required") @Size(max = 120) String location,
        @NotBlank(message = "Required qualification is required") @Size(max = 200) String requiredQualification,
        @NotBlank(message = "Required skills are required") @Size(max = 400) String requiredSkills,
        @NotBlank(message = "Experience required is required") @Size(max = 80) String experienceRequired,
        @NotBlank(message = "Salary range is required") @Size(max = 100) String salaryRange,
        @NotNull(message = "Employment type is required") EmploymentType employmentType,
        @Min(value = 1, message = "Vacancies must be at least 1") int vacancies,
        @NotNull(message = "Application deadline is required") LocalDate applicationDeadline,
        @NotBlank(message = "Application method is required") @Size(max = 120) String applicationMethod,
        JobStatus status
    ) {}

    public record JobResponse(
        Long id,
        String title,
        String companyName,
        String category,
        String description,
        String responsibilities,
        String location,
        String requiredQualification,
        String requiredSkills,
        String experienceRequired,
        String salaryRange,
        EmploymentType employmentType,
        int vacancies,
        LocalDate applicationDeadline,
        String applicationMethod,
        JobStatus status,
        boolean openForApplication,
        long applicationCount,
        boolean savedByCurrentUser,
        boolean appliedByCurrentUser,
        Instant publishedAt,
        Instant createdAt
    ) {}
}
