package com.jobbridge.service;

import com.jobbridge.domain.entity.JobSeekerProfile;
import com.jobbridge.domain.entity.Resume;
import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.ProfileDtos.*;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.JobSeekerProfileRepository;
import com.jobbridge.repository.ResumeRepository;
import com.jobbridge.repository.UserRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class ProfileService {

    private final UserRepository userRepository;
    private final JobSeekerProfileRepository profileRepository;
    private final ResumeRepository resumeRepository;
    private final ResumeStorageService resumeStorageService;

    public ProfileService(
        UserRepository userRepository,
        JobSeekerProfileRepository profileRepository,
        ResumeRepository resumeRepository,
        ResumeStorageService resumeStorageService
    ) {
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.resumeRepository = resumeRepository;
        this.resumeStorageService = resumeStorageService;
    }

    @Transactional(readOnly = true)
    public ProfileResponse getMyProfile(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
        JobSeekerProfile profile = profileRepository.findByUserId(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job Seeker profile not found."));
        return toDto(user, profile);
    }

    @Transactional
    public ProfileResponse updateMyProfile(Long userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
        JobSeekerProfile profile = profileRepository.findByUserId(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job Seeker profile not found."));

        user.setFullName(request.fullName().trim());
        userRepository.save(user);

        profile.setMobileNumber(request.mobileNumber().trim());
        profile.setCity(request.city().trim());
        profile.setQualification(request.qualification().trim());
        profile.setSkills(request.skills().trim());
        profile.setExperienceLevel(request.experienceLevel().trim());
        profileRepository.save(profile);

        return toDto(user, profile);
    }

    @Transactional
    public ProfileResponse uploadResume(Long userId, MultipartFile file) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
        JobSeekerProfile profile = profileRepository.findByUserId(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Job Seeker profile not found."));

        resumeStorageService.storeUploadedResume(user, file);
        return toDto(user, profile);
    }

    @Transactional(readOnly = true)
    public List<ProfileResponse> listAllJobSeekers() {
        return userRepository.findAllByRoleNameOrderByCreatedAtDesc(RoleName.JOB_SEEKER).stream()
            .map(u -> {
                JobSeekerProfile p = profileRepository.findByUserId(u.getId()).orElse(null);
                if (p == null) {
                    return new ProfileResponse(u.getId(), u.getFullName(), u.getEmail(), "—", "—", "—", "—", "—", null, u.getCreatedAt());
                }
                return toDto(u, p);
            })
            .toList();
    }

    private ProfileResponse toDto(User user, JobSeekerProfile profile) {
        Resume active = resumeRepository.findFirstByUserIdAndCurrentActiveTrueOrderByCreatedAtDesc(user.getId()).orElse(null);
        ResumeSummary summary = active != null
            ? new ResumeSummary(active.getId(), active.getOriginalFileName(), active.getFileSize(), active.getCreatedAt())
            : null;
        return new ProfileResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            profile.getMobileNumber(),
            profile.getCity(),
            profile.getQualification(),
            profile.getSkills(),
            profile.getExperienceLevel(),
            summary,
            user.getCreatedAt()
        );
    }
}
