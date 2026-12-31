package com.crumbly.backend.notification;

import java.time.LocalDateTime;

public record NotificationResponse(
    long notificationId, NotificationType type, long actorId, String actorNickname,
    long targetId, Long parentId, LocalDateTime createdAt, boolean read
) {
}
