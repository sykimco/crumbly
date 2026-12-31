package com.crumbly.backend.bakery.client;

import java.util.List;
import java.util.Set;

/**
 * 끝까지 받은 전국의 영업 중인 빵집 목록.
 *
 * @param openIds  영업 중인 모든 빵집의 관리번호. 저장할 수 없는 곳도 들어 있다.
 * @param bakeries 주소와 좌표가 온전해서 저장할 수 있는 빵집
 * @param skipped  저장할 수 없는 빵집과 그 이유
 */
public record PublicBakeryList(Set<String> openIds, List<PublicBakery> bakeries, List<Skipped> skipped) {

    /** name과 address는 비어 있으면 빈 문자열이다. */
    public record Skipped(String publicDataId, String name, String address, SkipReason reason) {
    }

    public enum SkipReason { NO_NAME, NO_ADDRESS, NO_LOCATION }
}
