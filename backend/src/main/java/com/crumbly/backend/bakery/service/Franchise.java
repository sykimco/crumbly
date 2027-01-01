package com.crumbly.backend.bakery.service;

import java.util.List;
import java.util.regex.Pattern;

/**
 * 전국 프랜차이즈와 마트·백화점·구내식당의 빵 코너를 가게 이름으로 구분한다.
 * 공공데이터에는 프랜차이즈 여부가 없어서, 전국의 영업 중인 상호 20,310건을 보고 정했다(2027-01-01).
 * 성심당, 이성당, 삼송빵집처럼 한 지역에서 시작한 빵집은 지점이 많아도 넣지 않는다.
 */
final class Franchise {
    /** 띄어쓰기를 뺀 이름에 들어 있으면 프랜차이즈로 본다. 신고된 이름의 표기가 제각각이라 다르게 적은 것도 넣는다. */
    private static final List<String> BRANDS = List.of(
        "파리바게뜨", "파리바게트", "파리바케", "파리바께", "파리바겟", "빠리바게", "파리크라상",
        "뚜레쥬르", "뚜레쥬루", "뚜레주르", "뚜래쥬르",
        "던킨", "크리스피크림", "브레댄코", "마인츠돔", "화이트리에", "떡보의하루", "코코호도", "이지화이트브레드", "르뽀미에",
        "메가엠지씨커피", "컴포즈커피", "빽다방", "이디야", "엔제리너스", "탐앤탐스", "더벤티",
        "배스킨라빈스", "롯데리아", "앤티앤스", "와플대학",
        "트레이더스", "코스트코", "홈플러스", "롯데슈퍼", "신세계푸드", "탑스베이커리", "베이커리코너", "밀크앤허니",
        "행사매대", "별도매대", "이벤트매대", "현대그린푸드", "풀무원푸드앤컬처", "아워홈", "베즐리"
    );

    /** 흔한 말이라 이름의 어디에 오는지까지 봐야 하는 것. "몽블랑 제과점"이나 "캘리포니아 베이커리팩토리"는 동네 빵집이다. */
    private static final Pattern PLACED = Pattern.compile(
        "^빚은|^이베이커리|^롯데마트|^롯데쇼핑|몽블랑제(?!과|리$)|(^|삼립|더프레시|마트)베이커리팩토리"
            + "|이마트에브리데이|밀앤베이커리이마트|에브리데이[가-힣]+점");

    /** 이마트의 빵 코너 "블랑제리 만촌점". 프랑스어로 빵집이라는 뜻이라 "블랑제리 새벽" 같은 동네 빵집과 지점 이름으로 구분한다. */
    private static final Pattern EMART = Pattern.compile("^\\s*블랑제리\\s*(\\([^)]*\\))?\\s*[가-힣]{2,6}점");

    private Franchise() {
    }

    static boolean matches(String bakeryName) {
        String name = bakeryName.replaceAll("\\s", "");
        return BRANDS.stream().anyMatch(name::contains)
            || PLACED.matcher(name).find()
            || EMART.matcher(bakeryName).find();
    }
}
