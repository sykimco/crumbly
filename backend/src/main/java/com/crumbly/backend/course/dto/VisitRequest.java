package com.crumbly.backend.course.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

/** 다녀온 기록. stops에 없는 빵집은 가지 않은 곳이라 코스에서 뺀다. */
public record VisitRequest(
    @NotNull LocalDate visitedOn,
    @NotNull @Size(min = 1, max = 20) List<@NotNull @Valid StopRecord> stops,
    boolean isPublic,
    boolean isTipPublic
) {
    public record StopRecord(
        @NotNull Long bakeryId,
        LocalTime arrivedAt,
        @Min(0) @Max(600) Integer waitMinutes,
        @NotNull @Size(max = 300) String tip
    ) {
    }
}
