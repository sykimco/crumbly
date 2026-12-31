package com.crumbly.backend.notification;

public enum NotificationType {
    COURSE_LIKE, POST_LIKE, COURSE_COMMENT, POST_COMMENT,
    COURSE_COMMENT_LIKE, POST_COMMENT_LIKE, FOLLOW, COURSE_TAKEN,
    /** 관리자가 보낸 알림. 글을 숨기거나 되돌렸을 때와, 신고를 처리했을 때 */
    CONTENT_NOTICE, REPORT_NOTICE
}
