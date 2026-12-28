package com.jobbridge.controller;

import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.AuthDtos.AuthResponse;
import com.jobbridge.dto.AuthDtos.RegisterRequest;
import com.jobbridge.dto.DashboardDtos.*;
import com.jobbridge.dto.ProfileDtos.ProfileResponse;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.AuthService;
import com.jobbridge.service.DashboardService;
import com.jobbridge.service.ProfileService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class DashboardAndAdminController {

    private final DashboardService dashboardService;
    private final ProfileService profileService;
    private final AuthService authService;

    public DashboardAndAdminController(
        DashboardService dashboardService,
        ProfileService profileService,
        AuthService authService
    ) {
        this.dashboardService = dashboardService;
        this.profileService = profileService;
        this.authService = authService;
    }

    @GetMapping("/dashboard/public")
    public ApiResponse<PublicHomeResponse> publicHome() {
        return ApiResponse.ok("Public portal data loaded", dashboardService.getPublicHome());
    }

    @GetMapping("/dashboard/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<AdminDashboardResponse> adminDashboard(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Admin dashboard loaded", dashboardService.getAdminDashboard(principal.getUserId()));
    }

    @GetMapping("/dashboard/job-seeker")
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<JobSeekerDashboardResponse> jobSeekerDashboard(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Job seeker dashboard loaded", dashboardService.getJobSeekerDashboard(principal.getUserId()));
    }

    @GetMapping("/admin/job-seekers")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<List<ProfileResponse>> listJobSeekers() {
        return ApiResponse.ok("Job seekers loaded", profileService.listAllJobSeekers());
    }

    @PostMapping("/admin/job-seekers")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiResponse<AuthResponse> createJobSeeker(@Valid @RequestBody RegisterRequest request) {
        return ApiResponse.ok("Job seeker created", authService.registerJobSeeker(request, true));
    }
}
