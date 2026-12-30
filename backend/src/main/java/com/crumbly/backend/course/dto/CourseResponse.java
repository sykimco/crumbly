package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.user.AuthorResponse;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public record CourseResponse(
    long courseId,
    String title,
    String introduction,
    Transport transport,
    int estimatedMinutes,
    List<String> tags,
    AuthorResponse author,
    List<StopResponse> stops,
    String coverImageUrl,
    LocalDate visitedOn,
    boolean isPublic,
    boolean isTipPublic,
    int viewCount,
    long likeCount,
    boolean liked,
    /** 이 코스를 가져간 사람 수 */
    long takenCount,
    SourceResponse source
) {
    public record StopResponse(
        long bakeryId,
        String name,
        String district,
        BigDecimal latitude,
        BigDecimal longitude,
        Transport transportToNext,
        Integer travelMinutesToNext,
        /** 예: "09:30" */
        String arrivedAt,
        Integer waitMinutes,
        String tip
    ) {
    }

    /** 가져온 코스의 원본. 원본이 비공개로 바뀌었거나 지워졌으면 null이다. */
    public record SourceResponse(long courseId, String title, String authorNickname) {
    }
}
