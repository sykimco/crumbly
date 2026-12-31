package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.user.AuthorResponse;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public record CourseResponse(
    long courseId,
    String title,
    /** 서식을 뺀 글. 목록에서는 앞부분만 준다. */
    String introduction,
    /** 서식 있는 글(JSON). 코스 하나를 볼 때만 넣는다. 서식 없이 쓴 옛 코스면 그때도 null이다. */
    String content,
    Transport transport,
    int estimatedMinutes,
    List<String> tags,
    AuthorResponse author,
    List<StopResponse> stops,
    Long coverImageId,
    LocalDateTime createdAt,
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
        String region,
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
