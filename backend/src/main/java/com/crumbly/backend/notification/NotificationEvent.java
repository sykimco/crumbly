package com.crumbly.backend.notification;

public record NotificationEvent(long recipientId, long actorId, NotificationType type, long targetId, Long parentId) {
}
