package com.crumbly.backend.user;

/** 팔로워와 팔로잉 목록의 한 사람. isFollowing은 목록을 보는 사람이 팔로우하는지 */
public record PersonResponse(
    long userId, String nickname, String avatar, String photoUrl, String introduction, boolean isFollowing
) {
}
