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

    @Test
    void 다르게_적은_프랜차이즈도_찾는다() {
        assertThat(List.of(
            "파리바케트 반포제일점", "파리바께트", "파리바겟트", "빠리바게뜨국립교통재활병원점", "뚜레주르 고창점", "뚜레쥬루 제과점",
            "이지 화이트 브레드 이수점", "빽다방 빵연구소 대구서재점", "빚은 정동점"
        )).allMatch(Franchise::matches);
    }

    @Test
    void 전국의_마트_빵_코너를_찾는다() {
        assertThat(List.of(
            "블랑제리만촌점", "블랑제리(Boulangerie)창원점2", "블랑제리 김포한강점 이벤트매대1", "이베이커리 진접점",
            "몽블랑제 신도림점", "몽블랑제(광양점2)", "몽 블랑제 영도점", "탑스베이커리 장승포점",
            "베이커리팩토리 이수점", "(주)SPC삼립 베이커리팩토리 빅마켓 금천점", "베이커리코너 롯데마트 양덕점", "베즐리 미아점"
        )).allMatch(Franchise::matches);
    }

    @Test
    void 다른_지역의_빵집도_지점이_많아도_남긴다() {
        assertThat(List.of(
            "이성당 잠실점", "삼송빵집 고속터미널역점", "태극당", "김영모과자점 서초본점", "나폴레옹과자점", "옵스 남천",
            "풍년제과 본점", "안스베이커리 송도점", "(주)비엔씨제과 롯데광복점", "김영모 과자점"
        )).noneMatch(Franchise::matches);
    }

    @Test
    void 이름이_비슷한_동네_빵집은_남긴다() {
        assertThat(List.of(
            "블랑제리 새벽", "블랑제리 레피", "블랑제리우트 녹번점", "블랑제리 구루망 과자점", "만들다블랑제리 안양점",
            "몽블랑제과점", "(주)캘리포니아베이커리팩토리", "에브리데이베이커리", "조이마트", "제이베이커리"
        )).noneMatch(Franchise::matches);
    }
}
