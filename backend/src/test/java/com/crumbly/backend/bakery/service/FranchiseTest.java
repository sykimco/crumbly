package com.crumbly.backend.bakery.service;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class FranchiseTest {

    @Test
    void 프랜차이즈는_띄어쓰기와_표기가_달라도_찾는다() {
        assertThat(List.of(
            "파리바게뜨 대전시청점", "파리바게트송촌점", "삼성자이 파리바게뜨", "뚜레쥬르(도안상대점)",
            "던킨도너츠 대전터미널서관점", "크리스피크림 대전둔산점", "화이트리에대전은행점",
            "떡보의 하루", "코스트코홀세일베이커리", "(주)신세계푸드 블랑제리둔산점"
        )).allMatch(Franchise::matches);
    }

    @Test
    void 대전_빵집은_지점이_많아도_남긴다() {
        assertThat(List.of(
            "성심당본점", "성심당 롯데대전점1", "디씨씨 성심당", "(주)스윗모먼트 하레하레 둔산점",
            "정인구팥빵", "꾸드뱅 베이커스하우스", "라블랑제", "꿈보드레"
        )).noneMatch(Franchise::matches);
    }
}
