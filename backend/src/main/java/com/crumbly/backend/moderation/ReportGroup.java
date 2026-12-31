package com.crumbly.backend.moderation;

import com.crumbly.backend.moderation.ReportRepository.Report;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/**
 * 글 하나에 온 신고를 묶은 것. 신고한 사람은 관리자에게도 알려주지 않는다.
 *
 * @param content           글을 지웠거나 비공개로 바꿨으면 null
 * @param topReason         가장 많이 고른 이유
 * @param authorReportCount 글쓴이가 지금까지 받은 신고 수
 * @param reports           최근 신고부터
 */
public record ReportGroup(
    ContentType type, long id, Content content, ReportStatus status, Reason topReason, long authorReportCount, List<Item> reports
) {
    static ReportGroup of(List<Report> reports, Content content, long authorReportCount) {
        var latest = reports.get(0);
        // 하나라도 살펴보는 중이면 묶음 전체를 확인 중으로 본다.
        var status = reports.stream().anyMatch(report -> report.status() == ReportStatus.CHECKING)
            ? ReportStatus.CHECKING : latest.status();
        return new ReportGroup(latest.target().type(), latest.target().id(), content, status, findTopReason(reports),
            authorReportCount,
            reports.stream().map(report -> new Item(report.reason(), report.detail(), report.createdAt())).toList());
    }

    private static Reason findTopReason(List<Report> reports) {
        Map<Reason, Long> counts = reports.stream()
            .collect(Collectors.groupingBy(Report::reason, Collectors.counting()));
        // 수가 같으면 심각한 이유부터 고른다. Reason은 그 순서로 적혀 있다.
        return counts.entrySet().stream()
            .min(Map.Entry.<Reason, Long>comparingByValue(Comparator.reverseOrder()).thenComparing(Map.Entry.comparingByKey()))
            .map(Map.Entry::getKey).orElseThrow();
    }

    static Map<ContentRef, List<Report>> group(List<Report> reports) {
        return reports.stream().collect(Collectors.groupingBy(Report::target));
    }

    public record Item(Reason reason, String detail, LocalDateTime createdAt) {
    }
}
