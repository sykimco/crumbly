package com.crumbly.backend.moderation;

import com.crumbly.backend.common.KoreaTime;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Repository
class ReportRepository {

    private final JdbcClient jdbc;

    ReportRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** 이미 신고한 글이면 먼저 보낸 신고를 그대로 둔다. */
    void add(long reporterId, ReportRequest request) {
        jdbc.sql("""
                INSERT INTO report (reporter_id, target_type, target_id, reason, detail, status, created_at)
                VALUES (:reporterId, :type, :id, :reason, :detail, 'RECEIVED', :now)
                ON DUPLICATE KEY UPDATE reporter_id = reporter_id
                """)
            .param("reporterId", reporterId).param("type", request.type().name()).param("id", request.id())
            .param("reason", request.reason().name())
            .param("detail", request.detail() == null || request.detail().isBlank() ? null : request.detail().strip())
            .param("now", KoreaTime.now()).update();
    }

    List<ContentRef> findReportedBy(long reporterId) {
        return jdbc.sql("SELECT target_type, target_id FROM report WHERE reporter_id = :reporterId")
            .param("reporterId", reporterId).query((row, index) -> toRef(row)).list();
    }

    /** 최근에 온 신고부터 */
    List<Report> findByStatus(Collection<ReportStatus> statuses, int size) {
        return jdbc.sql("SELECT * FROM report WHERE status IN (:statuses) ORDER BY id DESC LIMIT :size")
            .param("statuses", names(statuses)).param("size", size).query((row, index) -> toReport(row)).list();
    }

    List<Report> findOpen(ContentRef ref) {
        return jdbc.sql("""
                SELECT * FROM report
                WHERE target_type = :type AND target_id = :id AND status IN (:statuses) ORDER BY id DESC
                """)
            .param("type", ref.type().name()).param("id", ref.id()).param("statuses", names(ReportStatus.OPEN))
            .query((row, index) -> toReport(row)).list();
    }

    void update(Collection<Report> reports, ReportStatus status) {
        jdbc.sql("UPDATE report SET status = :status, handled_at = :handledAt WHERE id IN (:ids)")
            .param("status", status.name()).param("handledAt", status.isOpen() ? null : KoreaTime.now())
            .param("ids", reports.stream().map(Report::id).toList()).update();
    }

    /** 신고된 글의 수. 같은 글에 온 신고는 하나로 센다. */
    long countOpenTargets() {
        return jdbc.sql("SELECT COUNT(DISTINCT target_type, target_id) FROM report WHERE status IN (:statuses)")
            .param("statuses", names(ReportStatus.OPEN)).query(Long.class).single();
    }

    Map<Reason, Long> countReasons(ContentRef ref) {
        return jdbc.sql("""
                SELECT reason, COUNT(*) AS total FROM report
                WHERE target_type = :type AND target_id = :id GROUP BY reason
                """)
            .param("type", ref.type().name()).param("id", ref.id())
            .query((row, index) -> Map.entry(Reason.valueOf(row.getString("reason")), row.getLong("total"))).list()
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }

    /** 회원이 쓴 모든 글에 온 신고 수. 신고가 없는 회원은 결과에서 빠진다. */
    Map<Long, Long> countByAuthor(Collection<Long> authorIds) {
        if (authorIds.isEmpty()) return Map.of();
        return jdbc.sql("""
                SELECT content.author_id, COUNT(*) AS total FROM report
                JOIN moderated_content content
                    ON content.content_type = report.target_type AND content.content_id = report.target_id
                WHERE content.author_id IN (:authorIds) GROUP BY content.author_id
                """)
            .param("authorIds", authorIds)
            .query((row, index) -> Map.entry(row.getLong("author_id"), row.getLong("total"))).list()
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }

    private static List<String> names(Collection<ReportStatus> statuses) {
        return statuses.stream().map(ReportStatus::name).toList();
    }

    private static ContentRef toRef(ResultSet row) throws SQLException {
        return new ContentRef(ContentType.valueOf(row.getString("target_type")), row.getLong("target_id"));
    }

    private static Report toReport(ResultSet row) throws SQLException {
        return new Report(row.getLong("id"), row.getLong("reporter_id"), toRef(row),
            Reason.valueOf(row.getString("reason")), row.getString("detail"),
            ReportStatus.valueOf(row.getString("status")), row.getTimestamp("created_at").toLocalDateTime());
    }

    record Report(
        long id, long reporterId, ContentRef target, Reason reason, String detail, ReportStatus status, LocalDateTime createdAt
    ) {
    }
}
