package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;

import java.util.List;
import java.util.Objects;

/** 저장하기 전에 미리 보는 예상 시간. travelMinutes는 빵집 사이의 구간 순서다. */
public record EstimateResponse(int totalMinutes, List<Integer> travelMinutes) {
    public static EstimateResponse of(Course course) {
        return new EstimateResponse(course.getEstimatedMinutes(), course.getStops().stream()
            .map(CourseStop::getTravelMinutesToNext).filter(Objects::nonNull).toList());
    }
}
