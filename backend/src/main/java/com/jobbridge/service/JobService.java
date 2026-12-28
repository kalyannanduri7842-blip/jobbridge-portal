package com.jobbridge.service;

import com.jobbridge.domain.entity.Job;
import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.EmploymentType;
import com.jobbridge.domain.enums.JobStatus;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.JobDtos.*;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.ApplicationRepository;
import com.jobbridge.repository.JobRepository;
import com.jobbridge.repository.SavedJobRepository;
import com.jobbridge.repository.UserRepository;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedJobRepository savedJobRepository;
    private final NotificationService notificationService;

    public JobService(
        JobRepository jobRepository,
        UserRepository userRepository,
        ApplicationRepository applicationRepository,
        SavedJobRepository savedJobRepository,
        NotificationService notificationService
    ) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
        this.savedJobRepository = savedJobRepository;
        this.notificationService = notificationService;
    }

    @Transactional(readOnly = true)
    public List<JobResponse> searchJobs(
        String q, String location, String category, EmploymentType employmentType, String experience,
        JobStatus statusFilter, Long requesterUserId, RoleName requesterRole
    ) {
        boolean isAdmin = requesterRole == RoleName.ADMIN;
        JobStatus effectiveStatus = isAdmin ? statusFilter : JobStatus.PUBLISHED;
        boolean onlyOpen = !isAdmin;

        return jobRepository.searchJobs(
            effectiveStatus,
            onlyOpen,
            LocalDate.now(),
            employmentType,
            category != null ? category.trim() : null,
            location != null ? location.trim() : null,
            experience != null ? experience.trim() : null,
            q != null ? q.trim() : null
        ).stream().map(j -> toDto(j, requesterUserId)).toList();
    }

    @Transactional(readOnly = true)
    public JobResponse getById(Long id, Long requesterUserId, RoleName requesterRole) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        if (requesterRole != RoleName.ADMIN && job.getStatus() == JobStatus.DRAFT) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Job posting is not published.");
        }
        return toDto(job, requesterUserId);
    }

    @Transactional
    public JobResponse create(Long adminUserId, JobRequest request) {
        User admin = userRepository.findById(adminUserId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Admin user not found."));
        Job job = new Job();
        applyFields(job, request);
        job.setCreatedBy(admin);
        JobStatus desiredStatus = request.status() != null ? request.status() : JobStatus.PUBLISHED;
        job.setStatus(desiredStatus);
        if (desiredStatus == JobStatus.PUBLISHED) {
            job.setPublishedAt(Instant.now());
        }
        jobRepository.save(job);

        if (desiredStatus == JobStatus.PUBLISHED) {
            notificationService.notifyAllJobSeekers(
                "New Job Published: " + job.getTitle(),
                job.getCompanyName() + " posted a new opening in " + job.getLocation() + ".",
                "JOB",
                "/job-seeker/jobs"
            );
        }
        return toDto(job, adminUserId);
    }

    @Transactional
    public JobResponse update(Long adminUserId, Long id, JobRequest request) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        applyFields(job, request);
        if (request.status() != null) {
            job.setStatus(request.status());
            if (request.status() == JobStatus.PUBLISHED && job.getPublishedAt() == null) {
                job.setPublishedAt(Instant.now());
            }
        }
        jobRepository.save(job);
        return toDto(job, adminUserId);
    }

    @Transactional
    public JobResponse publish(Long adminUserId, Long id) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        boolean wasPublished = job.getStatus() == JobStatus.PUBLISHED;
        job.setStatus(JobStatus.PUBLISHED);
        if (job.getPublishedAt() == null) {
            job.setPublishedAt(Instant.now());
        }
        jobRepository.save(job);
        if (!wasPublished) {
            notificationService.notifyAllJobSeekers(
                "New Job Published: " + job.getTitle(),
                job.getCompanyName() + " is hiring for " + job.getTitle() + " (" + job.getLocation() + ").",
                "JOB",
                "/job-seeker/jobs"
            );
        }
        return toDto(job, adminUserId);
    }

    @Transactional
    public JobResponse unpublish(Long adminUserId, Long id) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        job.setStatus(JobStatus.DRAFT);
        jobRepository.save(job);
        return toDto(job, adminUserId);
    }

    @Transactional
    public JobResponse close(Long adminUserId, Long id) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        job.setStatus(JobStatus.CLOSED);
        jobRepository.save(job);
        return toDto(job, adminUserId);
    }

    @Transactional
    public void delete(Long id) {
        Job job = jobRepository.findById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));
        jobRepository.delete(job);
    }

    public JobResponse toDto(Job job, Long requesterUserId) {
        boolean open = job.getStatus() == JobStatus.PUBLISHED && !job.getApplicationDeadline().isBefore(LocalDate.now());
        long appCount = applicationRepository.countByJobId(job.getId());
        boolean saved = requesterUserId != null && savedJobRepository.existsByJobIdAndUserId(job.getId(), requesterUserId);
        boolean applied = requesterUserId != null && applicationRepository.existsByJobIdAndJobSeekerId(job.getId(), requesterUserId);
        return new JobResponse(
            job.getId(), job.getTitle(), job.getCompanyName(), job.getCategory(),
            job.getDescription(), job.getResponsibilities(), job.getLocation(),
            job.getRequiredQualification(), job.getRequiredSkills(), job.getExperienceRequired(),
            job.getSalaryRange(), job.getEmploymentType(), job.getVacancies(),
            job.getApplicationDeadline(), job.getApplicationMethod(), job.getStatus(),
            open, appCount, saved, applied, job.getPublishedAt(), job.getCreatedAt()
        );
    }

    private void applyFields(Job job, JobRequest r) {
        job.setTitle(r.title().trim());
        job.setCompanyName(r.companyName().trim());
        job.setCategory(r.category().trim());
        job.setDescription(r.description().trim());
        job.setResponsibilities(r.responsibilities() != null ? r.responsibilities().trim() : null);
        job.setLocation(r.location().trim());
        job.setRequiredQualification(r.requiredQualification().trim());
        job.setRequiredSkills(r.requiredSkills().trim());
        job.setExperienceRequired(r.experienceRequired().trim());
        job.setSalaryRange(r.salaryRange().trim());
        job.setEmploymentType(r.employmentType());
        job.setVacancies(r.vacancies());
        job.setApplicationDeadline(r.applicationDeadline());
        job.setApplicationMethod(r.applicationMethod().trim());
    }
}
