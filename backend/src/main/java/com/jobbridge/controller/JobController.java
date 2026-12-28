package com.jobbridge.controller;

import com.jobbridge.domain.enums.EmploymentType;
import com.jobbridge.domain.enums.JobStatus;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.JobDtos.*;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.JobService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @GetMapping
    public ApiResponse<List<JobResponse>> listJobs(
        @RequestParam(required = false) String q,
        @RequestParam(required = false) String location,
        @RequestParam(required = false) String category,
        @RequestParam(required = false) EmploymentType employmentType,
        @RequestParam(required = false) String experience,
        @RequestParam(required = false) JobStatus status,
        @AuthenticationPrincipal JobBridgeUserDetails principal
    ) {
        Long uid = principal != null ? principal.getUserId() : null;
        RoleName role = principal != null ? principal.getRole() : null;
        return ApiResponse.ok("Jobs loaded", jobService.searchJobs(q, location, category, employmentType, experience, status, uid, role));
    }

    @GetMapping("/{id}")
    public ApiResponse<JobResponse> getJob(
        @PathVariable Long id,
        @AuthenticationPrincipal JobBridgeUserDetails principal
    ) {
        Long uid = principal != null ? principal.getUserId() : null;
        RoleName role = principal != null ? principal.getRole() : null;
        return ApiResponse.ok("Job details loaded", jobService.getById(id, uid, role));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<JobResponse> createJob(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @Valid @RequestBody JobRequest request
    ) {
        return ApiResponse.ok("Job created successfully", jobService.create(principal.getUserId(), request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<JobResponse> updateJob(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id,
        @Valid @RequestBody JobRequest request
    ) {
        return ApiResponse.ok("Job updated successfully", jobService.update(principal.getUserId(), id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<Map<String, Long>> deleteJob(@PathVariable Long id) {
        jobService.delete(id);
        return ApiResponse.ok("Job deleted successfully", Map.of("id", id));
    }

    @PatchMapping("/{id}/publish")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<JobResponse> publishJob(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        return ApiResponse.ok("Job published", jobService.publish(principal.getUserId(), id));
    }

    @PatchMapping("/{id}/unpublish")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<JobResponse> unpublishJob(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        return ApiResponse.ok("Job moved to draft", jobService.unpublish(principal.getUserId(), id));
    }

    @PatchMapping("/{id}/close")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<JobResponse> closeJob(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        return ApiResponse.ok("Job closed", jobService.close(principal.getUserId(), id));
    }
}
