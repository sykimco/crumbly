package com.crumbly.backend.moderation;

/** 신고하고 숨길 수 있는 글의 종류. 이름은 DB의 moderated_content 뷰와 같다. */
public enum ContentType {
    POST("user_post", "글", "글을"),
    COURSE("course", "코스", "코스를"),
    POST_COMMENT("user_post_comment", "댓글", "댓글을"),
    COURSE_COMMENT("course_comment", "댓글", "댓글을"),
    REVIEW("review", "리뷰", "리뷰를");

    final String table;
    final String label;
    /** 알림 문장에 넣을 때 쓰는, 조사를 붙인 이름 */
    final String asObject;

    ContentType(String table, String label, String asObject) {
        this.table = table;
        this.label = label;
        this.asObject = asObject;
    }
}
