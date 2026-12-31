package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.client.PublicBakeryList.SkipReason;
import com.crumbly.backend.bakery.client.PublicBakeryList.Skipped;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.common.PageResponse;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/** 공공데이터를 언제 받았고 결과가 어땠는지, 저장하지 못한 곳은 어디인지 기록한다. */
@Repository
@Transactional
public class BakerySyncHistory {

    private static final int MAX_NAME = 100;
    private static final int MAX_TEXT = 255;
    /** 저장하지 못했지만 관리자가 직접 채운 곳은 뺀다. */
    private static final String UNSAVED = """
        FROM bakery_sync_skip skip
        WHERE NOT EXISTS (SELECT 1 FROM bakery WHERE bakery.public_data_id = skip.public_data_id)
            AND NOT EXISTS (SELECT 1 FROM bakery_alias alias WHERE alias.public_data_id = skip.public_data_id)
        """;

    private final NamedParameterJdbcTemplate jdbc;

    public BakerySyncHistory(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    public void recordSuccess(LocalDateTime startedAt, Counts counts, List<Skipped> skipped) {
        insert(startedAt, true, counts, null);
        jdbc.update("DELETE FROM bakery_sync_skip", Map.of());
        jdbc.batchUpdate("""
            INSERT INTO bakery_sync_skip (public_data_id, name, address, reason) VALUES (:id, :name, :address, :reason)
            """, skipped.stream().map(bakery -> new MapSqlParameterSource("id", bakery.publicDataId())
                .addValue("name", clip(bakery.name(), MAX_NAME)).addValue("address", clip(bakery.address(), MAX_TEXT))
                .addValue("reason", bakery.reason().name())).toArray(MapSqlParameterSource[]::new));
    }

    /** 실패하면 저장하지 못한 목록은 예전 것을 그대로 둔다. */
    public void recordFailure(LocalDateTime startedAt, String error) {
        insert(startedAt, false, new Counts(0, 0, 0, 0, 0), clip(error == null ? "알 수 없는 오류" : error, MAX_TEXT));
    }

    @Transactional(readOnly = true)
    public List<Run> findRecent(int size) {
        return jdbc.query("SELECT * FROM bakery_sync_run ORDER BY id DESC LIMIT :size", Map.of("size", size),
            BakerySyncHistory::toRun);
    }

    @Transactional(readOnly = true)
    public PageResponse<Skipped> findUnsaved(int page, int size) {
        var items = jdbc.query("SELECT skip.* " + UNSAVED + " ORDER BY skip.name, skip.public_data_id LIMIT :size OFFSET :offset",
            Map.of("size", size, "offset", page * size), BakerySyncHistory::toSkipped);
        return new PageResponse<>(items, countUnsaved(), page, size);
    }

    @Transactional(readOnly = true)
    public Optional<Skipped> findUnsaved(String publicDataId) {
        return jdbc.query("SELECT skip.* " + UNSAVED + " AND skip.public_data_id = :id", Map.of("id", publicDataId),
            BakerySyncHistory::toSkipped).stream().findFirst();
    }

    @Transactional(readOnly = true)
    public long countUnsaved() {
        return jdbc.queryForObject("SELECT COUNT(*) " + UNSAVED, Map.of(), Long.class);
    }

    private void insert(LocalDateTime startedAt, boolean succeeded, Counts counts, String error) {
        jdbc.update("""
            INSERT INTO bakery_sync_run (started_at, finished_at, succeeded,
                open_count, added_count, closed_count, merged_count, skipped_count, error)
            VALUES (:startedAt, :now, :succeeded, :open, :added, :closed, :merged, :skipped, :error)
            """, new MapSqlParameterSource("startedAt", startedAt).addValue("now", KoreaTime.now())
                .addValue("succeeded", succeeded).addValue("open", counts.open()).addValue("added", counts.added())
                .addValue("closed", counts.closed()).addValue("merged", counts.merged())
                .addValue("skipped", counts.skipped()).addValue("error", error));
    }

    private static String clip(String value, int length) {
        return value.length() <= length ? value : value.substring(0, length);
    }

    private static Run toRun(ResultSet row, int index) throws SQLException {
        return new Run(row.getTimestamp("started_at").toLocalDateTime(), row.getTimestamp("finished_at").toLocalDateTime(),
            row.getBoolean("succeeded"),
            new Counts(row.getInt("open_count"), row.getInt("added_count"), row.getInt("closed_count"),
                row.getInt("merged_count"), row.getInt("skipped_count")),
            row.getString("error"));
    }

    private static Skipped toSkipped(ResultSet row, int index) throws SQLException {
        return new Skipped(row.getString("public_data_id"), row.getString("name"), row.getString("address"),
            SkipReason.valueOf(row.getString("reason")));
    }

    /**
     * @param open    받은 영업 중인 빵집 수
     * @param merged  다른 빵집에 합친 신고 수
     * @param skipped 이름, 주소, 좌표가 온전하지 않아 저장하지 못한 수
     */
    public record Counts(int open, int added, int closed, int merged, int skipped) {
    }

    /** @param error 성공했으면 null */
    public record Run(LocalDateTime startedAt, LocalDateTime finishedAt, boolean succeeded, Counts counts, String error) {
    }
}
