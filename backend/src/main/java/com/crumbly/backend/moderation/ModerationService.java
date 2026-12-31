package com.crumbly.backend.moderation;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.common.PageResponse;
import com.crumbly.backend.content.ContentImageService;
import com.crumbly.backend.notification.AdminNotice;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.notification.NotificationType;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** 글을 찾아 숨기고 되돌린다. 지우지 않으므로 언제든 복구할 수 있다. */
@Service
@Transactional
public class ModerationService {

    private static final int PAGE_SIZE = 20;
    /** 회원 한 명의 활동을 볼 때 */
    private static final int ACTIVITY_SIZE = 50;

    private final ContentRepository contents;
    private final ReportService reports;
    private final ContentImageService images;
    private final AdminLog log;
    private final NotificationSink notifications;

    public ModerationService(
            ContentRepository contents, ReportService reports, ContentImageService images, AdminLog log,
            NotificationSink notifications
    ) {
        this.contents = contents;
        this.reports = reports;
        this.images = images;
        this.log = log;
        this.notifications = notifications;
    }

    @Transactional(readOnly = true)
    public PageResponse<Content> search(ContentSearch search, int page) {
        return contents.search(search, Math.max(page, 0), PAGE_SIZE);
    }

    @Transactional(readOnly = true)
    public List<Content> getActivity(long userId) {
        return contents.findByAuthor(userId, ACTIVITY_SIZE);
    }

    @Transactional(readOnly = true)
    public ContentDetail getDetail(ContentRef ref) {
        var content = require(ref);
        return new ContentDetail(content, contents.countComments(ref),
            switch (ref.type()) {
                case POST -> images.findIdsInPost(ref.id());
                case COURSE -> images.findIdsInCourse(ref.id());
                default -> List.of();
            },
            reports.countReasons(ref), log.findAbout(ref.type().name(), ref.id()));
    }

    /** 이 글에 온 신고도 함께 끝낸다. 이미 숨긴 글이면 아무 일도 하지 않는다. */
    public void hide(long adminId, ContentRef ref, HideRequest request) {
        var content = require(ref);
        if (contents.hide(ref, KoreaTime.now())) {
            long logId = log.record(adminId, AdminAction.CONTENT_HIDDEN, toTarget(content), request.reason().label,
                blankToNull(request.memo()));
            if (request.notifyAuthor()) {
                notifications.notice(new AdminNotice(content.author().userId(), adminId, NotificationType.CONTENT_NOTICE, logId,
                    "관리자가 내 %s 숨겼어요: %s (이유: %s)".formatted(
                        ref.type().asObject, content.name(), request.reason().label)));
            }
        }
        reports.finish(adminId, ref, ReportStatus.HIDDEN);
    }

    public void restore(long adminId, ContentRef ref) {
        var content = require(ref);
        if (!contents.restore(ref)) return;
        long logId = log.record(adminId, AdminAction.CONTENT_RESTORED, toTarget(content), null, null);
        notifications.notice(new AdminNotice(content.author().userId(), adminId, NotificationType.CONTENT_NOTICE, logId,
            "관리자가 숨겼던 내 %s 다시 보이게 했어요: %s".formatted(ref.type().asObject, content.name())));
    }

    static AdminLog.Target toTarget(Content content) {
        return new AdminLog.Target(content.type().name(), content.id(), content.name());
    }

    private Content require(ContentRef ref) {
        return contents.find(ref).orElseThrow(() ->
            new ResponseStatusException(HttpStatus.NOT_FOUND, "지웠거나 비공개로 바뀐 글입니다."));
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.strip();
    }
}
