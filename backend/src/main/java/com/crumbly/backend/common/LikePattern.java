package com.crumbly.backend.common;

/** SQL의 LIKE에 넣을 검색어. 함께 쓰는 SQL에는 ESCAPE '!'를 적는다. */
public final class LikePattern {

    private LikePattern() {
    }

    /** 띄어 쓴 낱말이 순서대로 들어 있으면 맞는다. 검색어가 없으면 null */
    public static String of(String keyword) {
        if (keyword == null || keyword.isBlank()) return null;
        return "%" + keyword.strip().replaceAll("[!%_]", "!$0").replaceAll("\\s+", "%") + "%";
    }
}
