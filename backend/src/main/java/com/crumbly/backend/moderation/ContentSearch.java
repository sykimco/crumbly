package com.crumbly.backend.moderation;

import com.crumbly.backend.common.LikePattern;

import java.util.Arrays;
import java.util.List;

/**
 * 관리자가 글을 찾는 조건.
 *
 * @param types   비우면 모든 종류
 * @param state   보기 상태. null이면 모두
 * @param keyword 제목, 내용, 작성자, 댓글이 달린 글이나 빵집의 이름
 */
public record ContentSearch(List<ContentType> types, State state, String keyword) {

    public enum State { VISIBLE, HIDDEN, REPORTED }

    public ContentSearch {
        types = types == null || types.isEmpty() ? Arrays.asList(ContentType.values()) : types;
    }

    /** null이면 거르지 않는다. */
    Boolean hidden() {
        if (state == State.HIDDEN) return true;
        return state == State.VISIBLE ? false : null;
    }

    boolean reported() {
        return state == State.REPORTED;
    }

    String pattern() {
        return LikePattern.of(keyword);
    }
}
