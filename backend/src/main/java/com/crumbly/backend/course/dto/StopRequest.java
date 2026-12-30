package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;
import jakarta.validation.constraints.NotNull;

/** 방문 순서대로 놓인 빵집. transportToNext가 null이면 대표 이동수단을 쓴다. */
public record StopRequest(@NotNull Long bakeryId, Transport transportToNext) {
}
