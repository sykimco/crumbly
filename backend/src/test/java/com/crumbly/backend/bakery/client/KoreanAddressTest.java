package com.crumbly.backend.bakery.client;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import static org.assertj.core.api.Assertions.assertThat;

class KoreanAddressTest {

    @ParameterizedTest
    @CsvSource({
        "서울특별시 중구 명동길 1, 서울, 중구",
        "경기도 수원시 팔달구 정조로 1, 경기, 수원시",
        "강원도 강릉시 경강로 1, 강원, 강릉시",
        "강원특별자치도 양양군 양양로 1, 강원, 양양군",
        "전라북도 전주시 완산구 태조로 1, 전북, 전주시",
        "광주광역시 동구 충장로 1, 광주, 동구",
        "전남광주통합특별시 동구 충장로 1, 광주, 동구",
        "전남광주통합특별시 순천시 중앙로 1, 전남, 순천시",
    })
    void 시도와_시군구를_읽는다(String address, String region, String district) {
        assertThat(KoreanAddress.parse(address)).contains(new KoreanAddress(region, district));
    }

    @Test
    void 세종은_시군구가_없다() {
        assertThat(KoreanAddress.parse("세종특별자치시 한누리대로 1")).contains(new KoreanAddress("세종", ""));
    }

    @Test
    void 우리나라_주소가_아니면_읽지_않는다() {
        assertThat(KoreanAddress.parse("서울특별시")).isEmpty();
        assertThat(KoreanAddress.parse("평양특별시 중구역 1")).isEmpty();
        assertThat(KoreanAddress.parse("서울특별시 명동길 1")).isEmpty();
    }
}
