package com.jobbridge.dto;

import java.time.Instant;
import java.util.List;

public class DashboardDtos {

    public record CategoryCount(String category, long count) {}

    public record PublicHomeResponse(
        long openJobsCount,
        long companiesCount,
        List<JobDtos.JobResponse> recentJobs,
        List<CategoryCount> popularCategories
    ) {}

    public record AdminDashboardResponse(
        long totalJobs,
        long publishedJobs,
        long draftJobs,
        long closedJobs,
        long totalApplications,
        long pendingApplications,
        long shortlistedCandidates,
        long totalJobSeekers,
        List<JobDtos.JobResponse> recentJobs,
        List<ApplicationDtos.ApplicationResponse> recentApplications
    ) {}

    public record JobSeekerDashboardResponse(
        long availableJobsCount,
        long appliedJobsCount,
        long pendingApplicationsCount,
        long shortlistedApplicationsCount,
        long savedJobsCount,
        List<JobDtos.JobResponse> recentJobs,
        List<ApplicationDtos.ApplicationResponse> recentApplications
    ) {}

    public record NotificationResponse(
        Long id,
        String title,
        String message,
        String category,
        String relatedRoute,
        boolean read,
        Instant readAt,
        Instant createdAt
    ) {}

    public record NotificationsPayload(
        long unreadCount,
        List<NotificationResponse> items
    ) {}
}
