package com.crumbly.backend.review;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import com.crumbly.backend.common.ValidBreadKind;

import java.util.List;

/** 리뷰를 쓰거나 고칠 때 받는 내용. 별점과 글은 꼭 있어야 한다. */
public record ReviewRequest(
    @Min(1) @Max(5) int rating,
    @NotNull @Size(max = 6) List<@NotNull @ValidBreadKind String> kinds,
    @NotNull @Size(max = 5) List<@NotNull @Pattern(regexp = "[^#\\s,]{1,10}") String> traits,
    /** 가게의 좋은 점. 빵의 특징과 따로 세 개까지 고른다. */
    @NotNull @Size(max = 3) List<@NotNull ShopPoint> shopPoints,
    @NotBlank @Size(max = 300) String text,
    /** 기다린 시간(분). 적지 않았으면 null */
    @Min(0) @Max(600) Integer waitMinutes
) {
}
