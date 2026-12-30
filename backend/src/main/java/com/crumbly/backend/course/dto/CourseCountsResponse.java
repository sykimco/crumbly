package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;

import java.util.Map;

/** 고르기 버튼에 적는 공개 코스 수. 코스가 없는 동네와 이동수단은 넣지 않는다. */
public record CourseCountsResponse(long total, Map<String, Long> districts, Map<Transport, Long> transports) {
}
