package com.crumbly.backend.bakery.dto;

/**
 * 빵집을 찾는 조건. 넣지 않은 조건은 보지 않는다.
 *
 * @param region  시·도. 넣지 않으면 전국
 * @param keyword 빵집 이름이나 지역
 * @param kind    사람들이 가장 많이 먹은 빵 종류
 * @param noWait  최근에 바로 입장했다고 적힌 곳만
 */
public record BakerySearch(String region, String keyword, String kind, boolean noWait) {
    public BakerySearch {
        region = blankToNull(region);
        keyword = blankToNull(keyword);
        kind = blankToNull(kind);
    }

    /** 띄어 쓴 낱말이 순서대로 들어 있으면 맞는다. "대전 성심당"으로 대전 중구에 있는 성심당을 찾는다. */
    public String keywordPattern() {
        if (keyword == null) return null;
        return "%" + keyword.replaceAll("[!%_]", "!$0").replaceAll("\\s+", "%") + "%";
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.strip();
    }
}
