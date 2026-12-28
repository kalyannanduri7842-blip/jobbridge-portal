package com.jobbridge.controller;

import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.JobDtos.JobResponse;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.SavedJobService;
import java.util.List;
import java.util.Map;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/saved-jobs")
public class SavedJobController {

    private final SavedJobService savedJobService;

    public SavedJobController(SavedJobService savedJobService) {
        this.savedJobService = savedJobService;
    }

    @GetMapping
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<List<JobResponse>> list(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Saved jobs loaded", savedJobService.listSaved(principal.getUserId()));
    }

    @PostMapping("/{jobId}")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<Map<String, Long>> save(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long jobId
    ) {
        savedJobService.save(principal.getUserId(), jobId);
        return ApiResponse.ok("Job saved", Map.of("jobId", jobId));
    }

    @DeleteMapping("/{jobId}")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<Map<String, Long>> remove(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long jobId
    ) {
        savedJobService.remove(principal.getUserId(), jobId);
        return ApiResponse.ok("Removed from saved jobs", Map.of("jobId", jobId));
    }
}
