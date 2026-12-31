package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

/** 코스를 만들거나 고칠 때 받는 내용. 시간은 받지 않고 서버가 계산한다. */
public record PlanRequest(
    @NotBlank @Size(max = 50) String title,
    /** 서식을 뺀 글. 줄바꿈이 더해질 수 있어 화면의 10,000자보다 넉넉하게 받는다. */
    @NotNull @Size(max = 20_000) String introduction,
    /** 편집기가 만든 서식 있는 글(JSON). 쓰지 않았으면 null */
    @Size(max = 500_000) String content,
    /** 먼저 올리고 받은 대표 사진의 번호. 없으면 null */
    Long coverImageId,
    @NotNull Transport transport,
    @NotNull @Size(max = 5) List<@NotNull @Pattern(regexp = "[^#\\s,]{1,12}") String> tags,
    @NotNull @Size(min = 1, max = 20) List<@NotNull @Valid StopRequest> stops,
    /** 다른 사람의 코스를 가져왔을 때만 값이 있다. 고칠 때는 쓰지 않는다. */
    Long sourceCourseId,
    boolean isPublic
) {
}
