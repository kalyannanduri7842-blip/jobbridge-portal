package com.jobbridge.controller;

import com.jobbridge.domain.entity.Resume;
import com.jobbridge.domain.enums.ApplicationStatus;
import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.ApplicationDtos.*;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.ApplicationService;
import com.jobbridge.service.ResumeStorageService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;
    private final ResumeStorageService resumeStorageService;

    public ApplicationController(ApplicationService applicationService, ResumeStorageService resumeStorageService) {
        this.applicationService = applicationService;
        this.resumeStorageService = resumeStorageService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<ApplicationResponse> applyMultipart(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @RequestParam Long jobId,
        @RequestParam(required = false) String candidateName,
        @RequestParam(required = false) String candidateEmail,
        @RequestParam(required = false) String candidateMobile,
        @RequestParam(required = false) String coverNote,
        @RequestPart(value = "resume", required = false) MultipartFile resume
    ) {
        return ApiResponse.ok(
            "Application submitted successfully",
            applicationService.apply(principal.getUserId(), jobId, candidateName, candidateEmail, candidateMobile, coverNote, resume)
        );
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<List<ApplicationResponse>> myApplications(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("My applications loaded", applicationService.getMyApplications(principal.getUserId()));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<List<ApplicationResponse>> allApplications(
        @RequestParam(required = false) Long jobId,
        @RequestParam(required = false) ApplicationStatus status,
        @RequestParam(required = false) String q
    ) {
        return ApiResponse.ok("Applications loaded", applicationService.searchAll(jobId, status, q));
    }

    @GetMapping("/{id}")
    public ApiResponse<ApplicationResponse> getApplication(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        return ApiResponse.ok("Application loaded",
            applicationService.getAuthorizedApplication(id, principal.getUserId(), principal.getRole()));
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<ApplicationResponse> updateStatus(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id,
        @Valid @RequestBody UpdateApplicationStatusRequest request
    ) {
        return ApiResponse.ok("Application status updated",
            applicationService.updateStatus(principal.getUserId(), id, request));
    }

    @GetMapping("/{id}/resume")
    public ResponseEntity<Resource> downloadApplicationResume(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        ApplicationResponse app = applicationService.getAuthorizedApplication(id, principal.getUserId(), principal.getRole());
        Resume resume = resumeStorageService.getAuthorizedResume(app.resumeId(), principal.getUserId(), principal.getRole());
        Resource resource = resumeStorageService.loadAsResource(resume);
        return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_PDF)
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resume.getOriginalFileName() + "\"")
            .body(resource);
    }
}
