package com.crumbly.backend.moderation;

import com.crumbly.backend.audit.AdminLog;

import java.util.List;
import java.util.Map;

/**
 * 관리자가 고른 글을 자세히 볼 때
 *
 * @param commentCount 글과 코스에 달린 댓글 수
 * @param imageIds     글과 코스에 넣은 사진
 * @param reasons      신고 이유마다 몇 건인지
 */
public record ContentDetail(
    Content content, long commentCount, List<Long> imageIds, Map<Reason, Long> reasons, List<AdminLog.Entry> logs
) {
}
