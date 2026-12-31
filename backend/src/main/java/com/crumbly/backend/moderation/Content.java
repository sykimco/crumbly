package com.crumbly.backend.moderation;

import com.crumbly.backend.user.AuthorResponse;

import java.time.LocalDateTime;

/**
 * 관리자가 보는 글 하나.
 *
 * @param title       글과 코스의 제목. 댓글과 리뷰는 null
 * @param rating      리뷰의 별점. 나머지는 null
 * @param parent      댓글이 달린 글이나 리뷰를 쓴 빵집. 글과 코스는 null
 * @param reportCount 지금까지 받은 신고 수
 */
public record Content(
    ContentType type, long id, AuthorResponse author, String title, String text, Integer rating, Parent parent,
    LocalDateTime createdAt, boolean hidden, long reportCount
) {
    private static final int NAME_LENGTH = 30;

    public ContentRef ref() {
        return new ContentRef(type, id);
    }

    /** 기록과 알림에 적을 이름. 댓글과 리뷰는 제목이 없어서 내용의 앞부분을 쓴다. */
    String name() {
        if (title != null) return title;
        return text.length() <= NAME_LENGTH ? text : text.substring(0, NAME_LENGTH) + "…";
    }

    /** @param type POST, COURSE, BAKERY */
    public record Parent(String type, long id, String title) {
    }
}
