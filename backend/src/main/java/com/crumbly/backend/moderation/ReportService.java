package com.crumbly.backend.moderation;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.moderation.ReportRepository.Report;
import com.crumbly.backend.notification.AdminNotice;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.notification.NotificationType;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Collection;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/** 신고를 받고, 관리자가 정한 결과를 신고한 사람에게 알린다. */
@Service
@Transactional
public class ReportService {

    /** 관리 화면에 한 번에 보여줄 신고 수 */
    private static final int MAX_REPORTS = 500;

    private final ReportRepository reports;
    private final ContentRepository contents;
    private final AdminLog log;
    private final NotificationSink notifications;

    public ReportService(
            ReportRepository reports, ContentRepository contents, AdminLog log, NotificationSink notifications
    ) {
        this.reports = reports;
        this.contents = contents;
        this.log = log;
        this.notifications = notifications;
    }

    /** 다른 사람이 쓴, 지금 볼 수 있는 글만 신고할 수 있다. 같은 글을 다시 신고해도 한 번만 남는다. */
    public void report(long reporterId, ReportRequest request) {
        var content = contents.find(new ContentRef(request.type(), request.id())).filter(found -> !found.hidden())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "글을 찾을 수 없습니다."));
        if (content.author().userId() == reporterId) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "내가 쓴 글은 신고할 수 없습니다.");
        }
        reports.add(reporterId, request);
    }

    @Transactional(readOnly = true)
    public List<ContentRef> getReportedBy(long reporterId) {
        return reports.findReportedBy(reporterId);
    }

    /** open이면 처리할 신고를 많이 온 순서로, 아니면 끝난 신고를 최근 순서로 준다. */
    @Transactional(readOnly = true)
    public List<ReportGroup> getGroups(boolean open) {
        var statuses = open ? ReportStatus.OPEN : List.of(ReportStatus.DISMISSED, ReportStatus.HIDDEN);
        Map<ContentRef, List<Report>> groups = ReportGroup.group(reports.findByStatus(statuses, MAX_REPORTS));
        Map<ContentRef, Content> found = contents.findAll(groups.keySet());
        Map<Long, Long> received = reports.countByAuthor(
            found.values().stream().map(content -> content.author().userId()).collect(Collectors.toSet()));

        Comparator<List<Report>> newest = Comparator.comparingLong((List<Report> group) -> group.get(0).id()).reversed();
        Comparator<List<Report>> most = Comparator.comparingInt((List<Report> group) -> group.size()).reversed();
        return groups.values().stream().sorted(open ? most.thenComparing(newest) : newest).map(group -> {
            var content = found.get(group.get(0).target());
            return ReportGroup.of(group, content,
                content == null ? 0 : received.getOrDefault(content.author().userId(), 0L));
        }).toList();
    }

    @Transactional(readOnly = true)
    public long countOpen() {
        return reports.countOpenTargets();
    }

    @Transactional(readOnly = true)
    public Map<Long, Long> countByAuthor(Collection<Long> authorIds) {
        return reports.countByAuthor(authorIds);
    }

    Map<Reason, Long> countReasons(ContentRef ref) {
        return reports.countReasons(ref);
    }

    public void markChecking(long adminId, ContentRef ref) {
        var open = requireOpen(ref);
        reports.update(open, ReportStatus.CHECKING);
        log.record(adminId, AdminAction.REPORT_CHECKING, toTarget(ref), null, null);
    }

    /** 문제가 없다고 보고 글을 그대로 둔다. 글이 이미 지워졌어도 신고를 끝낼 수 있다. */
    public void dismiss(long adminId, ContentRef ref) {
        requireOpen(ref);
        finish(adminId, ref, ReportStatus.DISMISSED);
        log.record(adminId, AdminAction.REPORT_DISMISSED, toTarget(ref), null, null);
    }

    /** 이 글에 온 신고를 모두 끝내고 신고한 사람들에게 알린다. 남은 신고가 없으면 아무 일도 하지 않는다. */
    void finish(long adminId, ContentRef ref, ReportStatus result) {
        var open = reports.findOpen(ref);
        if (open.isEmpty()) return;
        reports.update(open, result);
        String message = result == ReportStatus.HIDDEN
            ? "신고한 %s 숨겼어요. 알려줘서 고마워요."
            : "신고한 %s 확인했어요. 숨길 만한 문제는 찾지 못했어요.";
        for (Report report : open) {
            notifications.notice(new AdminNotice(report.reporterId(), adminId, NotificationType.REPORT_NOTICE, report.id(),
                message.formatted(ref.type().asObject)));
        }
    }

    private List<Report> requireOpen(ContentRef ref) {
        var open = reports.findOpen(ref);
        if (open.isEmpty()) throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 끝난 신고입니다.");
        return open;
    }

    private AdminLog.Target toTarget(ContentRef ref) {
        return contents.find(ref).map(ModerationService::toTarget)
            .orElseGet(() -> new AdminLog.Target(ref.type().name(), ref.id(), "지운 " + ref.type().label));
    }
}
