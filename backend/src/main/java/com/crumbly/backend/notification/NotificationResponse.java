package com.crumbly.backend.notification;

import java.time.LocalDateTime;

public record NotificationResponse(
    long notificationId, NotificationType type,
    /** 관리자가 보낸 알림이면 둘 다 null */
    Long actorId, String actorNickname,
    long targetId, Long parentId,
    /** 관리자가 보낸 알림의 문장. 나머지는 null */
    String message, LocalDateTime createdAt, boolean read
) {
}
