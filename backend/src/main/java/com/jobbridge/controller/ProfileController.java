package com.jobbridge.controller;

import com.jobbridge.domain.entity.Resume;
import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.ProfileDtos.*;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.ProfileService;
import com.jobbridge.service.ResumeStorageService;
import jakarta.validation.Valid;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {

    private final ProfileService profileService;
    private final ResumeStorageService resumeStorageService;

    public ProfileController(ProfileService profileService, ResumeStorageService resumeStorageService) {
        this.profileService = profileService;
        this.resumeStorageService = resumeStorageService;
    }

    @GetMapping
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<ProfileResponse> getProfile(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Profile loaded", profileService.getMyProfile(principal.getUserId()));
    }

    @PutMapping
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<ProfileResponse> updateProfile(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @Valid @RequestBody UpdateProfileRequest request
    ) {
        return ApiResponse.ok("Profile updated", profileService.updateMyProfile(principal.getUserId(), request));
    }

    @PostMapping(value = "/resume", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('JOB_SEEKER')")
    public ApiResponse<ProfileResponse> uploadResume(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @RequestPart("file") MultipartFile file
    ) {
        return ApiResponse.ok("Resume uploaded successfully", profileService.uploadResume(principal.getUserId(), file));
    }

    @GetMapping("/resume/{resumeId}")
    public ResponseEntity<Resource> downloadResume(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long resumeId
    ) {
        Resume resume = resumeStorageService.getAuthorizedResume(resumeId, principal.getUserId(), principal.getRole());
        Resource resource = resumeStorageService.loadAsResource(resume);
        return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_PDF)
            .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + resume.getOriginalFileName() + "\"")
            .body(resource);
    }
}
