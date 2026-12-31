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
    boolean edited
) {
}
