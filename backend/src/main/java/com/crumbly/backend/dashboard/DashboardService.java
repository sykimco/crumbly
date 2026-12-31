package com.crumbly.backend.dashboard;

import com.crumbly.backend.bakery.repository.BakerySyncHistory;
import com.crumbly.backend.bakery.service.BakeryDuplicateService;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.moderation.ReportService;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

/** 관리자가 처음 보는 숫자. 비공개 코스는 세지 않는다. */
@Service
@Transactional(readOnly = true)
public class DashboardService {

    private static final int DAYS = 14;

    private final JdbcClient jdbc;
    private final ReportService reports;
    private final BakeryDuplicateService duplicates;
    private final BakerySyncHistory history;

    public DashboardService(
            JdbcClient jdbc, ReportService reports, BakeryDuplicateService duplicates, BakerySyncHistory history
    ) {
        this.jdbc = jdbc;
        this.reports = reports;
        this.duplicates = duplicates;
        this.history = history;
    }

    public Dashboard getDashboard() {
        var today = KoreaTime.today();
        var from = today.minusDays(DAYS - 1);
        var posts = countByDay("SELECT created_at FROM user_post", from);
        var courses = countByDay("SELECT created_at FROM course WHERE is_public", from);
        var received = countByDay("SELECT created_at FROM report", from);
        var days = IntStream.range(0, DAYS).mapToObj(from::plusDays).map(day -> new Day(day,
            posts.getOrDefault(day, 0L), courses.getOrDefault(day, 0L), received.getOrDefault(day, 0L))).toList();
        return new Dashboard(days, countOpenBakeries(), reports.countOpen(), duplicates.count(), history.countUnsaved());
    }

    /** rows는 이 클래스가 정한 문장만 들어온다. */
    private Map<LocalDate, Long> countByDay(String rows, LocalDate from) {
        return jdbc.sql("""
                SELECT DATE(created_at) AS day, COUNT(*) AS total FROM (%s) written WHERE created_at >= :from GROUP BY DATE(created_at)
                """.formatted(rows))
            .param("from", from.atStartOfDay())
            .query((row, index) -> Map.entry(row.getDate("day").toLocalDate(), row.getLong("total"))).list()
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }

    private long countOpenBakeries() {
        return jdbc.sql("SELECT COUNT(*) FROM bakery WHERE closed_at IS NULL AND NOT is_franchise").query(Long.class).single();
    }

    /**
     * @param days           오늘까지 2주. 마지막이 오늘이다.
     * @param openReports    처리할 신고가 온 글의 수
     * @param duplicatePairs 같은 가게로 보이는 빵집의 짝
     */
    public record Dashboard(List<Day> days, long openBakeries, long openReports, long duplicatePairs, long unsavedBakeries) {
    }

    public record Day(LocalDate date, long posts, long courses, long reports) {
    }
}
