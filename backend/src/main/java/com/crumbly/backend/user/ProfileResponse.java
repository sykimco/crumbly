package com.crumbly.backend.user;

import java.util.List;

/** 누구나 볼 수 있는 회원 정보. 이메일과 이름은 넣지 않는다. */
public record ProfileResponse(
    long userId,
    String nickname,
    String avatar,
    String photoUrl,
    String introduction,
    List<String> favoriteBreads,
    List<String> traits,
    int followerCount,
    int followingCount,
    /** 보고 있는 회원이 이 사람을 팔로우하는지. 로그인하지 않았으면 false */
    boolean isFollowing
) {
}
