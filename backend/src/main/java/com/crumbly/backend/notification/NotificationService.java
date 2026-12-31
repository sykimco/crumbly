package com.crumbly.backend.notification;

import com.crumbly.backend.common.KoreaTime;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@Service
public class NotificationService implements NotificationSink {
    private final NamedParameterJdbcTemplate jdbc;
    private final NotificationStream stream;

    public NotificationService(NamedParameterJdbcTemplate jdbc, NotificationStream stream) {
        this.jdbc = jdbc;
        this.stream = stream;
    }

    @Override
    @Transactional
    public void record(NotificationEvent event) {
        insert(event, null);
    }

    @Override
    @Transactional
    public void notice(AdminNotice notice) {
        insert(new NotificationEvent(notice.recipientId(), notice.adminId(), notice.type(), notice.sourceId(), null),
            notice.message());
    }

    private void insert(NotificationEvent event, String message) {
        if (event.recipientId() == event.actorId()) return;
        int inserted = jdbc.update("""
            INSERT IGNORE INTO notification (recipient_id, actor_id, type, target_id, parent_id, message, created_at)
            VALUES (:recipient, :actor, :type, :target, :parent, :message, :now)
            """, new MapSqlParameterSource()
                .addValue("recipient", event.recipientId()).addValue("actor", event.actorId())
                .addValue("type", event.type().name()).addValue("target", event.targetId())
                .addValue("parent", event.parentId()).addValue("message", message).addValue("now", KoreaTime.now()));
        if (inserted == 0) return;
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override public void afterCommit() { stream.changed(event.recipientId()); }
        });
    }

    @Transactional(readOnly = true)
    public List<NotificationResponse> list(long userId) {
        return jdbc.query("""
            SELECT n.*, u.nickname FROM notification n JOIN users u ON u.id = n.actor_id
            WHERE n.recipient_id = :userId ORDER BY n.id DESC LIMIT 50
            """, Map.of("userId", userId), (row, index) -> {
                String message = row.getString("message");
                boolean fromAdmin = message != null;
                return new NotificationResponse(
                    row.getLong("id"), NotificationType.valueOf(row.getString("type")),
                    fromAdmin ? null : (Long) row.getLong("actor_id"), fromAdmin ? null : row.getString("nickname"),
                    row.getLong("target_id"), row.getObject("parent_id", Long.class), message,
                    row.getTimestamp("created_at").toLocalDateTime(), row.getTimestamp("read_at") != null);
            });
    }

    @Transactional(readOnly = true)
    public long unreadCount(long userId) {
        return jdbc.queryForObject("SELECT count(*) FROM notification WHERE recipient_id = :userId AND read_at IS NULL",
            Map.of("userId", userId), Long.class);
    }

    @Transactional
    public void markRead(long userId, long notificationId) {
        int updated = jdbc.update("""
            UPDATE notification SET read_at = COALESCE(read_at, CURRENT_TIMESTAMP)
            WHERE id = :notificationId AND recipient_id = :userId
            """, Map.of("notificationId", notificationId, "userId", userId));
        if (updated == 0) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "알림을 찾을 수 없습니다.");
    }
}
