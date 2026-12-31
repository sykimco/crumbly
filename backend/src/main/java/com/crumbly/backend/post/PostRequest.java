package com.crumbly.backend.post;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.List;

/**
 * 글을 쓰거나 고칠 때 받는 내용.
 *
 * @param content  편집기가 만든 서식 있는 글(JSON)
 * @param text     같은 글에서 서식을 뺀 것. 줄바꿈이 더해질 수 있어 화면의 10,000자보다 넉넉하게 받는다.
 * @param coverImageId 대표 사진. 먼저 올리고 받은 번호이며, 없으면 null
 * @param courseId 붙인 코스. 없으면 null
 */
public record PostRequest(
    @NotBlank @Size(max = 50) String title,
    @NotBlank @Size(max = 500_000) String content,
    @NotNull @Size(max = 20_000) String text,
    Long coverImageId,
    Long courseId,
    @NotNull @Size(max = 5) List<@NotNull @Size(max = 500) @Pattern(regexp = "https?://\\S+") String> links
) {
}
