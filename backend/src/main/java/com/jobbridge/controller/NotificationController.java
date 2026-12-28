package com.jobbridge.controller;

import com.jobbridge.dto.ApiResponse;
import com.jobbridge.dto.DashboardDtos.NotificationResponse;
import com.jobbridge.dto.DashboardDtos.NotificationsPayload;
import com.jobbridge.security.JobBridgeUserDetails;
import com.jobbridge.service.NotificationService;
import java.util.Map;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public ApiResponse<NotificationsPayload> list(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("Notifications loaded", notificationService.getMyNotifications(principal.getUserId()));
    }

    @PatchMapping("/{id}/read")
    public ApiResponse<NotificationResponse> markRead(
        @AuthenticationPrincipal JobBridgeUserDetails principal,
        @PathVariable Long id
    ) {
        return ApiResponse.ok("Notification marked as read", notificationService.markRead(principal.getUserId(), id));
    }

    @PatchMapping("/read-all")
    public ApiResponse<Map<String, Long>> markAllRead(@AuthenticationPrincipal JobBridgeUserDetails principal) {
        return ApiResponse.ok("All notifications marked as read", Map.of("updated", notificationService.markAllRead(principal.getUserId())));
    }
}
