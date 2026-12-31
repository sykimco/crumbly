package com.crumbly.backend.bakery.service;

import java.util.List;

/**
 * 전국 프랜차이즈와 마트 안 빵 코너를 가게 이름으로 구분한다.
 * 공공데이터에는 프랜차이즈 여부가 없다. 성심당, 하레하레처럼 한 지역에서 시작한 빵집은 지점이 많아도 넣지 않는다.
 */
final class Franchise {
    private static final List<String> BRANDS = List.of(
        "파리바게뜨", "파리바게트", "파리크라상", "뚜레쥬르", "던킨", "크리스피크림",
        "브레댄코", "마인츠돔", "화이트리에", "떡보의하루", "코코호도",
        "메가엠지씨커피", "컴포즈커피",
        "트레이더스", "코스트코", "홈플러스", "롯데슈퍼", "신세계푸드"
    );

    private Franchise() {
    }

    static boolean matches(String bakeryName) {
        String name = bakeryName.replaceAll("\\s", "");
        return BRANDS.stream().anyMatch(name::contains);
    }
}
