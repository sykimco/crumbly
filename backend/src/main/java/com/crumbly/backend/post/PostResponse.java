package com.crumbly.backend.post;

import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.user.AuthorResponse;

import java.time.OffsetDateTime;
import java.util.List;

public record PostResponse(
    long postId,
    AuthorResponse author,
    OffsetDateTime writtenAt,
    /** 쓴 뒤에 고쳤는지 */
    boolean edited,
    /** 관리자가 숨겼는지. 숨긴 글은 쓴 사람에게만 준다. */
    boolean hidden,
    String title,
    /** 서식 없는 글. 목록에서는 앞부분만 준다. */
    String text,
    /** 서식 있는 글(JSON). 글 하나를 볼 때만 넣고, 목록에서는 null이다. */
    String content,
    /** 대표 사진. 없으면 null */
    Long coverImageId,
    List<String> links,
    /** 붙인 코스가 없거나 비공개로 바뀌었으면 null */
    AttachedCourse course,
    boolean liked,
    long likeCount,
    long commentCount
) {
    public record AttachedCourse(
        long courseId, String title, Transport transport, int estimatedMinutes, Long coverImageId, List<Stop> stops
    ) {
    }

    public record Stop(long bakeryId, String name) {
    }
}
