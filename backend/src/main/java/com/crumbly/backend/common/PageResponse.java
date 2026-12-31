package com.crumbly.backend.common;

import java.util.List;

/**
 * 나눠서 보는 목록의 한 쪽.
 *
 * @param total 모든 쪽을 합친 수
 * @param page  0부터 센다.
 */
public record PageResponse<T>(List<T> items, long total, int page, int size) {
}
