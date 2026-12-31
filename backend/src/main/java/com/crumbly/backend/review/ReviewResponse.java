package com.crumbly.backend.review;

import com.crumbly.backend.user.AuthorResponse;

import java.time.LocalDate;
import java.util.List;

public record ReviewResponse(
    long reviewId,
    AuthorResponse author,
    int rating,
    List<String> kinds,
    List<String> traits,
    List<ShopPoint> shopPoints,
    String text,
    /** 기다린 시간(분). 적지 않았으면 null */
    Integer waitMinutes,
    LocalDate writtenOn,
    boolean edited,
    /** 관리자가 숨겼는지. 숨긴 리뷰는 쓴 사람에게만 주고, 별점과 대기시간 평균에서도 뺀다. */
    boolean hidden
) {
}
