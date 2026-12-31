package com.crumbly.backend.user;

/** 코스나 댓글을 쓴 사람. photoUrl은 직접 올린 사진이 없으면 null이다. */
public record AuthorResponse(long userId, String nickname, String avatar, String photoUrl) {
}
