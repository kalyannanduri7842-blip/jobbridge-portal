package com.jobbridge.service;

import com.jobbridge.domain.entity.JobSeekerProfile;
import com.jobbridge.domain.entity.PasswordResetToken;
import com.jobbridge.domain.entity.RoleEntity;
import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.AuthDtos.*;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.JobSeekerProfileRepository;
import com.jobbridge.repository.PasswordResetTokenRepository;
import com.jobbridge.repository.RoleRepository;
import com.jobbridge.repository.UserRepository;
import com.jobbridge.security.JwtService;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final JobSeekerProfileRepository profileRepository;
    private final PasswordResetTokenRepository resetTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final NotificationService notificationService;

    public AuthService(
        UserRepository userRepository,
        RoleRepository roleRepository,
        JobSeekerProfileRepository profileRepository,
        PasswordResetTokenRepository resetTokenRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService,
        NotificationService notificationService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.profileRepository = profileRepository;
        this.resetTokenRepository = resetTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.notificationService = notificationService;
    }

    @Transactional
    public AuthResponse registerJobSeeker(RegisterRequest request, boolean createdByAdmin) {
        if (!request.password().equals(request.confirmPassword())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Password and Confirm Password do not match.");
        }
        String email = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account is already registered with this email.");
        }

        RoleEntity seekerRole = roleRepository.findByName(RoleName.JOB_SEEKER)
            .orElseThrow(() -> new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "JOB_SEEKER role is not initialized."));

        User user = new User();
        user.setRole(seekerRole);
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setFullName(request.fullName().trim());
        user.setActive(true);
        userRepository.save(user);

        JobSeekerProfile profile = new JobSeekerProfile();
        profile.setUser(user);
        profile.setMobileNumber(request.mobileNumber().trim());
        profile.setCity(request.city().trim());
        profile.setQualification(request.qualification().trim());
        profile.setSkills(request.skills().trim());
        profile.setExperienceLevel("Fresher (0-1 years)");
        profileRepository.save(profile);

        notificationService.notifyAdmins(
            "New Job Seeker Registration",
            user.getFullName() + " (" + email + ", " + profile.getCity() + ") registered on JobBridge.",
            "REGISTRATION",
            "/admin/job-seekers"
        );
        notificationService.notifyUser(
            user,
            "Welcome to JobBridge",
            createdByAdmin
                ? "Your Job Seeker account was provisioned by Admin. Complete your profile and upload your PDF resume."
                : "Your JobBridge account is ready. Upload your PDF resume in My Profile and start applying for open jobs.",
            "ACCOUNT",
            "/job-seeker/profile"
        );

        return buildResponse(user, profile.getCity());
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().trim())
            .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password."));
        if (!user.isActive()) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Your account is inactive. Contact Administrator.");
        }
        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid email or password.");
        }

        user.setLastLoginAt(Instant.now());
        userRepository.save(user);
        String city = profileRepository.findByUserId(user.getId()).map(JobSeekerProfile::getCity).orElse(null);
        return buildResponse(user, city);
    }

    @Transactional
    public ForgotPasswordResponse forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().trim()).orElse(null);
        if (user == null) {
            return new ForgotPasswordResponse("If that email is registered, a reset token has been generated.", null, null);
        }
        PasswordResetToken reset = new PasswordResetToken();
        reset.setUser(user);
        reset.setToken(UUID.randomUUID().toString());
        reset.setExpiresAt(Instant.now().plus(30, ChronoUnit.MINUTES));
        resetTokenRepository.save(reset);
        return new ForgotPasswordResponse("Password reset token generated (valid for 30 minutes).", reset.getToken(), reset.getExpiresAt());
    }

    @Transactional
    public void resetPassword(ResetPasswordRequest request) {
        PasswordResetToken reset = resetTokenRepository.findByToken(request.token().trim())
            .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Invalid reset token."));
        if (reset.isUsed() || reset.getExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Reset token is expired or already used.");
        }
        User user = reset.getUser();
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
        reset.setUsed(true);
        resetTokenRepository.save(reset);
    }

    @Transactional(readOnly = true)
    public AuthUserView getCurrentUser(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found."));
        String city = profileRepository.findByUserId(userId).map(JobSeekerProfile::getCity).orElse(null);
        return new AuthUserView(user.getId(), user.getFullName(), user.getEmail(), user.getRole().getName(), city);
    }

    private AuthResponse buildResponse(User user, String city) {
        String token = jwtService.generateToken(user);
        return new AuthResponse(
            token,
            jwtService.getExpirationSeconds(),
            new AuthUserView(user.getId(), user.getFullName(), user.getEmail(), user.getRole().getName(), city)
        );
    }
}
