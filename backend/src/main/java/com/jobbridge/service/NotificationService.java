package com.jobbridge.service;

import com.jobbridge.domain.entity.Notification;
import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.RoleName;
import com.jobbridge.dto.DashboardDtos.NotificationResponse;
import com.jobbridge.dto.DashboardDtos.NotificationsPayload;
import com.jobbridge.exception.ApiException;
import com.jobbridge.repository.NotificationRepository;
import com.jobbridge.repository.UserRepository;
import java.time.Instant;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(NotificationRepository notificationRepository, UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void notifyUser(User recipient, String title, String message, String category, String relatedRoute) {
        Notification n = new Notification();
        n.setRecipient(recipient);
        n.setTitle(title);
        n.setMessage(message);
        n.setCategory(category);
        n.setRelatedRoute(relatedRoute);
        notificationRepository.save(n);
    }

    @Transactional
    public void notifyAdmins(String title, String message, String category, String relatedRoute) {
        for (User admin : userRepository.findAllByRoleNameAndActiveTrue(RoleName.ADMIN)) {
            notifyUser(admin, title, message, category, relatedRoute);
        }
    }

    @Transactional
    public void notifyAllJobSeekers(String title, String message, String category, String relatedRoute) {
        for (User seeker : userRepository.findAllByRoleNameAndActiveTrue(RoleName.JOB_SEEKER)) {
            notifyUser(seeker, title, message, category, relatedRoute);
        }
    }

    @Transactional(readOnly = true)
    public NotificationsPayload getMyNotifications(Long userId) {
        long unread = notificationRepository.countByRecipientIdAndReadFalse(userId);
        List<NotificationResponse> items = notificationRepository.findAllByRecipientIdOrderByCreatedAtDesc(userId).stream()
            .map(this::toDto)
            .toList();
        return new NotificationsPayload(unread, items);
    }

    @Transactional
    public NotificationResponse markRead(Long userId, Long notificationId) {
        Notification n = notificationRepository.findById(notificationId)
            .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Notification not found."));
        if (!n.getRecipient().getId().equals(userId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Cannot access another user's notification.");
        }
        if (!n.isRead()) {
            n.setRead(true);
            n.setReadAt(Instant.now());
            notificationRepository.save(n);
        }
        return toDto(n);
    }

    @Transactional
    public long markAllRead(Long userId) {
        List<Notification> list = notificationRepository.findAllByRecipientIdOrderByCreatedAtDesc(userId);
        Instant now = Instant.now();
        long updated = 0;
        for (Notification n : list) {
            if (!n.isRead()) {
                n.setRead(true);
                n.setReadAt(now);
                updated++;
            }
        }
        if (updated > 0) notificationRepository.saveAll(list);
        return updated;
    }

    private NotificationResponse toDto(Notification n) {
        return new NotificationResponse(
            n.getId(), n.getTitle(), n.getMessage(),
            n.getCategory(), n.getRelatedRoute(), n.isRead(),
            n.getReadAt(), n.getCreatedAt()
        );
    }
}
