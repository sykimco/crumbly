package com.crumbly.backend.user;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.common.KoreaTime;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/** 문제가 이어지는 회원이 한동안 글을 쓰지 못하게 한다. 읽기, 좋아요, 삭제, 탈퇴는 막지 않는다. */
@Service
@Transactional
public class UserRestrictions {

    private final JdbcClient jdbc;
    private final AdminLog log;

    public UserRestrictions(JdbcClient jdbc, AdminLog log) {
        this.jdbc = jdbc;
        this.log = log;
    }

    /** 지금 걸려 있는 제한 */
    @Transactional(readOnly = true)
    public Optional<Restriction> findCurrent(long userId) {
        var now = KoreaTime.now();
        return findAll(userId).stream()
            .filter(found -> found.liftedAt() == null && (found.endsAt() == null || found.endsAt().isAfter(now)))
            .findFirst().map(found -> new Restriction(found.endsAt(), found.reason()));
    }

    /** 최근 기록부터 */
    @Transactional(readOnly = true)
    public List<History> findAll(long userId) {
        return jdbc.sql("""
                SELECT restriction.*, admin.nickname FROM user_restriction restriction
                LEFT JOIN users admin ON admin.id = restriction.admin_id
                WHERE restriction.user_id = :userId ORDER BY restriction.id DESC
                """)
            .param("userId", userId).query(UserRestrictions::toHistory).list();
    }

    /** 이미 제한됐으면 새 기간과 이유로 바꾼다. days가 null이면 관리자가 풀 때까지다. */
    public void restrict(long adminId, AuthorResponse member, Integer days, String reason) {
        end(member.userId());
        var now = KoreaTime.now();
        jdbc.sql("""
                INSERT INTO user_restriction (user_id, admin_id, reason, started_at, ends_at)
                VALUES (:userId, :adminId, :reason, :now, :endsAt)
                """)
            .param("userId", member.userId()).param("adminId", adminId).param("reason", reason)
            .param("now", now).param("endsAt", days == null ? null : now.plusDays(days)).update();
        log.record(adminId, AdminAction.USER_RESTRICTED, target(member), reason, null);
    }

    public void release(long adminId, AuthorResponse member) {
        if (findCurrent(member.userId()).isEmpty()) return;
        end(member.userId());
        log.record(adminId, AdminAction.USER_RELEASED, target(member), null, null);
    }

    private void end(long userId) {
        jdbc.sql("""
                UPDATE user_restriction SET lifted_at = :now
                WHERE user_id = :userId AND lifted_at IS NULL AND (ends_at IS NULL OR ends_at > :now)
                """)
            .param("userId", userId).param("now", KoreaTime.now()).update();
    }

    private static AdminLog.Target target(AuthorResponse member) {
        return new AdminLog.Target(AdminLog.USER, member.userId(), member.nickname());
    }

    private static History toHistory(ResultSet row, int index) throws SQLException {
        return new History(row.getString("nickname"), row.getString("reason"),
            row.getTimestamp("started_at").toLocalDateTime(), toTime(row, "ends_at"), toTime(row, "lifted_at"));
    }

    private static LocalDateTime toTime(ResultSet row, String column) throws SQLException {
        var time = row.getTimestamp(column);
        return time == null ? null : time.toLocalDateTime();
    }

    /** 제한된 회원에게 보여주는 내용. until이 null이면 관리자가 풀 때까지다. */
    public record Restriction(LocalDateTime until, String reason) {
    }

    /** @param adminNickname 탈퇴한 관리자면 null */
    public record History(
        String adminNickname, String reason, LocalDateTime startedAt, LocalDateTime endsAt, LocalDateTime liftedAt
    ) {
    }
}
