package com.jobbridge.dto;

import com.jobbridge.domain.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;

public class ApplicationDtos {

    public record StatusHistoryItem(
        Long id,
        ApplicationStatus status,
        String remarks,
        String changedByName,
        Instant changedAt
    ) {}

    public record UpdateApplicationStatusRequest(
        @NotNull(message = "Status is required") ApplicationStatus status,
        @Size(max = 500) String remarks
    ) {}

    public record ApplicationResponse(
        Long id,
        String referenceNumber,
        Long jobId,
        String jobTitle,
        String companyName,
        String jobLocation,
        Long jobSeekerUserId,
        String candidateName,
        String candidateEmail,
        String candidateMobile,
        String candidateCity,
        String candidateQualification,
        String candidateSkills,
        String candidateExperienceLevel,
        String coverNote,
        Long resumeId,
        String resumeFileName,
        long resumeSizeBytes,
        ApplicationStatus status,
        String adminRemarks,
        Instant appliedAt,
        Instant updatedAt,
        List<StatusHistoryItem> history
    ) {}
}
