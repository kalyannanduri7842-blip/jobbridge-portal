package com.jobbridge.service;

import com.jobbridge.domain.entity.*;
import com.jobbridge.domain.enums.ApplicationStatus;
import com.jobbridge.domain.enums.JobStatus;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.ApplicationDtos.*;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.*;
import java.time.Instant;
import java.time.LocalDate;
import java.time.Year;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final ApplicationStatusHistoryRepository historyRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final JobSeekerProfileRepository profileRepository;
    private final ResumeRepository resumeRepository;
    private final ResumeStorageService resumeStorageService;
    private final NotificationService notificationService;

    public ApplicationService(
        ApplicationRepository applicationRepository,
        ApplicationStatusHistoryRepository historyRepository,
        JobRepository jobRepository,
        UserRepository userRepository,
        JobSeekerProfileRepository profileRepository,
        ResumeRepository resumeRepository,
        ResumeStorageService resumeStorageService,
        NotificationService notificationService
    ) {
        this.applicationRepository = applicationRepository;
        this.historyRepository = historyRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.resumeRepository = resumeRepository;
        this.resumeStorageService = resumeStorageService;
        this.notificationService = notificationService;
    }

    @Transactional
    public ApplicationResponse apply(
        Long jobSeekerUserId, Long jobId, String candidateName, String candidateEmail,
        String candidateMobile, String coverNote, MultipartFile resumeFile
    ) {
        User seeker = userRepository.findById(jobSeekerUserId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job seeker account not found."));
        Job job = jobRepository.findById(jobId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job posting not found."));

        if (job.getStatus() != JobStatus.PUBLISHED) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Applications are only accepted for published jobs.");
        }
        if (job.getApplicationDeadline().isBefore(LocalDate.now())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "The application deadline for this job has passed.");
        }
        if (applicationRepository.existsByJobIdAndJobSeekerId(jobId, jobSeekerUserId)) {
            throw new ApiException(HttpStatus.CONFLICT, "You have already applied for this job.");
        }

        Resume resumeUsed;
        if (resumeFile != null && !resumeFile.isEmpty()) {
            resumeUsed = resumeStorageService.storeUploadedResume(seeker, resumeFile);
        } else {
            resumeUsed = resumeRepository.findFirstByUserIdAndCurrentActiveTrueOrderByCreatedAtDesc(jobSeekerUserId)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST,
                    "Please upload a PDF resume or save a default resume in My Profile before applying."));
        }

        JobSeekerProfile profile = profileRepository.findByUserId(jobSeekerUserId).orElse(null);

        Application app = new Application();
        app.setReferenceNumber(generateReference());
        app.setJob(job);
        app.setJobSeeker(seeker);
        app.setResume(resumeUsed);
        app.setCandidateName(candidateName != null && !candidateName.isBlank() ? candidateName.trim() : seeker.getFullName());
        app.setCandidateEmail(candidateEmail != null && !candidateEmail.isBlank() ? candidateEmail.trim() : seeker.getEmail());
        app.setCandidateMobile(candidateMobile != null && !candidateMobile.isBlank()
            ? candidateMobile.trim()
            : (profile != null ? profile.getMobileNumber() : "N/A"));
        app.setCoverNote(coverNote != null && !coverNote.isBlank() ? coverNote.trim() : null);
        app.setStatus(ApplicationStatus.APPLIED);
        app.setAdminRemarks("Application received and queued for review.");
        app.setAppliedAt(Instant.now());
        applicationRepository.save(app);

        ApplicationStatusHistory initialHistory = new ApplicationStatusHistory();
        initialHistory.setApplication(app);
        initialHistory.setStatus(ApplicationStatus.APPLIED);
        initialHistory.setRemarks("Application submitted with resume " + resumeUsed.getOriginalFileName());
        initialHistory.setChangedBy(seeker);
        initialHistory.setChangedAt(app.getAppliedAt());
        historyRepository.save(initialHistory);

        notificationService.notifyUser(
            seeker,
            "Application Submitted: " + job.getTitle(),
            "Reference " + app.getReferenceNumber() + " for " + job.getCompanyName() + " was submitted successfully.",
            "APPLICATION",
            "/job-seeker/applications"
        );
        notificationService.notifyAdmins(
            "New Job Application: " + job.getTitle(),
            app.getCandidateName() + " applied for " + job.getTitle() + " (" + app.getReferenceNumber() + ").",
            "APPLICATION",
            "/admin/applications"
        );

        return toDto(app);
    }

    @Transactional(readOnly = true)
    public List<ApplicationResponse> getMyApplications(Long userId) {
        return applicationRepository.findAllByJobSeekerIdOrderByAppliedAtDesc(userId).stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public List<ApplicationResponse> searchAll(Long jobId, ApplicationStatus status, String q) {
        return applicationRepository.searchApplications(jobId, status, q != null ? q.trim() : null).stream()
            .map(this::toDto)
            .toList();
    }

    @Transactional(readOnly = true)
    public ApplicationResponse getAuthorizedApplication(Long id, Long requesterUserId, RoleName requesterRole) {
        Application app = applicationRepository.findDetailedById(id)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Application not found."));
        if (requesterRole != RoleName.ADMIN && !app.getJobSeeker().getId().equals(requesterUserId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "You do not have permission to view this application.");
        }
        return toDto(app);
    }

    @Transactional
    public ApplicationResponse updateStatus(Long adminUserId, Long applicationId, UpdateApplicationStatusRequest request) {
        User admin = userRepository.findById(adminUserId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Admin user not found."));
        Application app = applicationRepository.findDetailedById(applicationId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Application not found."));

        app.setStatus(request.status());
        String remarkText = (request.remarks() != null && !request.remarks().isBlank())
            ? request.remarks().trim()
            : "Status updated to " + request.status().name();
        app.setAdminRemarks(remarkText);
        applicationRepository.save(app);

        ApplicationStatusHistory entry = new ApplicationStatusHistory();
        entry.setApplication(app);
        entry.setStatus(request.status());
        entry.setRemarks(remarkText);
        entry.setChangedBy(admin);
        entry.setChangedAt(Instant.now());
        historyRepository.save(entry);

        notificationService.notifyUser(
            app.getJobSeeker(),
            "Application Status Updated: " + request.status().name(),
            "Your application " + app.getReferenceNumber() + " for " + app.getJob().getTitle()
                + " is now " + request.status().name() + ". Remarks: " + remarkText,
            "STATUS",
            "/job-seeker/applications"
        );

        return toDto(app);
    }

    public ApplicationResponse toDto(Application app) {
        JobSeekerProfile profile = profileRepository.findByUserId(app.getJobSeeker().getId()).orElse(null);
        List<StatusHistoryItem> history = historyRepository.findAllByApplicationIdOrderByChangedAtAsc(app.getId()).stream()
            .map(h -> new StatusHistoryItem(
                h.getId(), h.getStatus(), h.getRemarks(), h.getChangedBy().getFullName(), h.getChangedAt()
            ))
            .toList();

        return new ApplicationResponse(
            app.getId(),
            app.getReferenceNumber(),
            app.getJob().getId(),
            app.getJob().getTitle(),
            app.getJob().getCompanyName(),
            app.getJob().getLocation(),
            app.getJobSeeker().getId(),
            app.getCandidateName(),
            app.getCandidateEmail(),
            app.getCandidateMobile(),
            profile != null ? profile.getCity() : "—",
            profile != null ? profile.getQualification() : "—",
            profile != null ? profile.getSkills() : "—",
            profile != null ? profile.getExperienceLevel() : "—",
            app.getCoverNote(),
            app.getResume().getId(),
            app.getResume().getOriginalFileName(),
            app.getResume().getFileSize(),
            app.getStatus(),
            app.getAdminRemarks(),
            app.getAppliedAt(),
            app.getUpdatedAt(),
            history
        );
    }

    private String generateReference() {
        long seq = applicationRepository.count() + 1;
        int year = Year.now().getValue();
        while (true) {
            String candidate = String.format("JB-%d-%04d", year, seq);
            if (applicationRepository.searchApplications(null, null, candidate).stream()
                .noneMatch(a -> a.getReferenceNumber().equals(candidate))) {
                return candidate;
            }
            seq++;
        }
    }
}
