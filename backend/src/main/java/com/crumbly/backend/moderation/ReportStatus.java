package com.crumbly.backend.moderation;

import java.util.List;

/** 신고의 처리 상태 */
public enum ReportStatus {
    RECEIVED, CHECKING, DISMISSED, HIDDEN;

    /** 아직 끝나지 않은 상태 */
    static final List<ReportStatus> OPEN = List.of(RECEIVED, CHECKING);

    boolean isOpen() {
        return OPEN.contains(this);
    }
}
