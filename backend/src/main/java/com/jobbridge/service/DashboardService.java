package com.jobbridge.service;

import com.jobbridge.domain.entity.Job;
import com.jobbridge.domain.enums.ApplicationStatus;
import com.jobbridge.domain.enums.JobStatus;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.DashboardDtos.*;
import com.jobbridge.repository.ApplicationRepository;
import com.jobbridge.repository.JobRepository;
import com.jobbridge.repository.SavedJobRepository;
import com.jobbridge.repository.UserRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DashboardService {

    private final JobRepository jobRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedJobRepository savedJobRepository;
    private final UserRepository userRepository;
    private final JobService jobService;
    private final ApplicationService applicationService;

    public DashboardService(
        JobRepository jobRepository,
        ApplicationRepository applicationRepository,
        SavedJobRepository savedJobRepository,
        UserRepository userRepository,
        JobService jobService,
        ApplicationService applicationService
    ) {
        this.jobRepository = jobRepository;
        this.applicationRepository = applicationRepository;
        this.savedJobRepository = savedJobRepository;
        this.userRepository = userRepository;
        this.jobService = jobService;
        this.applicationService = applicationService;
    }

    @Transactional(readOnly = true)
    public PublicHomeResponse getPublicHome() {
        LocalDate today = LocalDate.now();
        List<Job> openJobs = jobRepository.searchJobs(JobStatus.PUBLISHED, true, today, null, null, null, null, null);
        long companies = openJobs.stream().map(Job::getCompanyName).distinct().count();
        Map<String, Long> categoryMap = openJobs.stream()
            .collect(Collectors.groupingBy(Job::getCategory, Collectors.counting()));
        List<CategoryCount> categories = categoryMap.entrySet().stream()
            .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
            .map(e -> new CategoryCount(e.getKey(), e.getValue()))
            .toList();
        var recent = openJobs.stream().limit(6).map(j -> jobService.toDto(j, null)).toList();
        return new PublicHomeResponse(openJobs.size(), companies, recent, categories);
    }

    @Transactional(readOnly = true)
    public AdminDashboardResponse getAdminDashboard(Long adminUserId) {
        long totalJobs = jobRepository.count();
        long publishedJobs = jobRepository.countByStatus(JobStatus.PUBLISHED);
        long draftJobs = jobRepository.countByStatus(JobStatus.DRAFT);
        long closedJobs = jobRepository.countByStatus(JobStatus.CLOSED);
        long totalApps = applicationRepository.count();
        long pendingApps = applicationRepository.countByStatusIn(
            List.of(ApplicationStatus.APPLIED, ApplicationStatus.UNDER_REVIEW));
        long shortlisted = applicationRepository.countByStatusIn(
            List.of(ApplicationStatus.SHORTLISTED, ApplicationStatus.INTERVIEW, ApplicationStatus.SELECTED));
        long seekers = userRepository.findAllByRoleNameOrderByCreatedAtDesc(RoleName.JOB_SEEKER).size();

        var recentJobs = jobRepository.searchJobs(null, false, LocalDate.now(), null, null, null, null, null)
            .stream().limit(6).map(j -> jobService.toDto(j, adminUserId)).toList();
        var recentApps = applicationRepository.searchApplications(null, null, null)
            .stream().limit(6).map(applicationService::toDto).toList();

        return new AdminDashboardResponse(
            totalJobs, publishedJobs, draftJobs, closedJobs,
            totalApps, pendingApps, shortlisted, seekers,
            recentJobs, recentApps
        );
    }

    @Transactional(readOnly = true)
    public JobSeekerDashboardResponse getJobSeekerDashboard(Long seekerUserId) {
        LocalDate today = LocalDate.now();
        long availableJobs = jobRepository.countByStatusAndApplicationDeadlineGreaterThanEqual(JobStatus.PUBLISHED, today);
        long applied = applicationRepository.countByJobSeekerId(seekerUserId);
        long pending = applicationRepository.countByJobSeekerIdAndStatusIn(
            seekerUserId, List.of(ApplicationStatus.APPLIED, ApplicationStatus.UNDER_REVIEW));
        long shortlisted = applicationRepository.countByJobSeekerIdAndStatusIn(
            seekerUserId, List.of(ApplicationStatus.SHORTLISTED, ApplicationStatus.INTERVIEW, ApplicationStatus.SELECTED));
        long saved = savedJobRepository.findAllByUserIdOrderByCreatedAtDesc(seekerUserId).size();

        var recentJobs = jobRepository
            .findTop6ByStatusAndApplicationDeadlineGreaterThanEqualOrderByPublishedAtDescCreatedAtDesc(JobStatus.PUBLISHED, today)
            .stream().map(j -> jobService.toDto(j, seekerUserId)).toList();
        var recentApps = applicationRepository.findAllByJobSeekerIdOrderByAppliedAtDesc(seekerUserId)
            .stream().limit(5).map(applicationService::toDto).toList();

        return new JobSeekerDashboardResponse(
            availableJobs, applied, pending, shortlisted, saved, recentJobs, recentApps
        );
    }
}
