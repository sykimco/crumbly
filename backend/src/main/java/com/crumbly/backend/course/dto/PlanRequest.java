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
    @NotNull @Size(max = 500) String introduction,
    @NotNull Transport transport,
    @NotNull @Size(max = 5) List<@NotNull @Pattern(regexp = "[^#\\s,]{1,12}") String> tags,
    @NotNull @Size(min = 1, max = 20) List<@NotNull @Valid StopRequest> stops,
    /** 다른 사람의 코스를 가져왔을 때만 값이 있다. 고칠 때는 쓰지 않는다. */
    Long sourceCourseId
) {
}
