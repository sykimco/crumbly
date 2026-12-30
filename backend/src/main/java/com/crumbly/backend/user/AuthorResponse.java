package com.crumbly.backend.user;

/** 코스나 댓글을 쓴 사람. photoUrl은 사진 업로드가 생기기 전까지 항상 null이다. */
public record AuthorResponse(long userId, String nickname, String avatar, String photoUrl) {
}
