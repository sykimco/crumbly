package com.crumbly.backend.audit;

import com.crumbly.backend.common.KoreaTime;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;

/** 관리자가 언제 무엇을 했는지 남긴다. 기록은 고치거나 지우지 않는다. */
@Repository
public class AdminLog {

    public static final String USER = "USER";
    public static final String BAKERY = "BAKERY";

    private static final int MAX_NAME = 100;

    private final JdbcClient jdbc;

    public AdminLog(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** 기록한 번호를 돌려준다. reason과 memo는 없으면 null이다. */
    public long record(long adminId, AdminAction action, Target target, String reason, String memo) {
        var key = new GeneratedKeyHolder();
        jdbc.sql("""
                INSERT INTO admin_log (admin_id, action, target_type, target_id, target_name, reason, memo, created_at)
                VALUES (:adminId, :action, :type, :id, :name, :reason, :memo, :now)
                """)
            .param("adminId", adminId).param("action", action.name())
            .param("type", target.type()).param("id", target.id()).param("name", target.name())
            .param("reason", reason).param("memo", memo).param("now", KoreaTime.now()).update(key);
        return Objects.requireNonNull(key.getKey()).longValue();
    }

    public List<Entry> findRecent(int size) {
        return jdbc.sql(SELECT + "ORDER BY log.id DESC LIMIT :size").param("size", size).query(AdminLog::toEntry).list();
    }

    public List<Entry> findAbout(String targetType, long targetId) {
        return jdbc.sql(SELECT + "WHERE log.target_type = :type AND log.target_id = :id ORDER BY log.id DESC")
            .param("type", targetType).param("id", targetId).query(AdminLog::toEntry).list();
    }

    private static final String SELECT = """
        SELECT log.*, admin.nickname FROM admin_log log LEFT JOIN users admin ON admin.id = log.admin_id
        """;

    private static Entry toEntry(ResultSet row, int index) throws SQLException {
        return new Entry(row.getLong("id"), row.getString("nickname"), AdminAction.valueOf(row.getString("action")),
            row.getString("target_type"), row.getLong("target_id"), row.getString("target_name"),
            row.getString("reason"), row.getString("memo"), row.getTimestamp("created_at").toLocalDateTime());
    }

    /** @param name 그때의 제목이나 이름. 길면 자른다. */
    public record Target(String type, long id, String name) {
        public Target {
            name = name.length() <= MAX_NAME ? name : name.substring(0, MAX_NAME);
        }
    }

    /** @param adminNickname 탈퇴한 관리자면 null */
    public record Entry(
        long logId, String adminNickname, AdminAction action, String targetType, long targetId, String targetName,
        String reason, String memo, LocalDateTime createdAt
    ) {
    }
}
