package com.crumbly.backend.course.dto;

import com.crumbly.backend.user.AuthorResponse;

import java.time.LocalDate;

public record TipResponse(
    /** 한 줄만 공개하고 코스는 공개하지 않았으면 courseId와 courseTitle이 null이다. */
    Long courseId,
    String courseTitle,
    long bakeryId,
    String bakeryName,
    String region,
    String district,
    AuthorResponse author,
    LocalDate visitedOn,
    String arrivedAt,
    Integer waitMinutes,
    String text
) {
}
