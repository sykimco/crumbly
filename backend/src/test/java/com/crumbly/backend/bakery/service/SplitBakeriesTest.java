package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class SplitBakeriesTest {

    @Test
    void 같은_건물에서_이름_끝의_숫자만_다르면_하나로_묶는다() {
        assertThat(names(
            source("1", "성심당 롯데대전점1", "계룡로 598, 롯데백화점 1층 일부 (괴정동)", 0),
            source("2", "성심당 롯데대전점2", "계룡로 598, 롯데백화점 지하1층 (괴정동)", 0),
            source("3", "성심당롯데대전점", "계룡로 598 (괴정동)", 0))).containsExactly("성심당 롯데대전점");
    }

    @Test
    void 번호가_붙은_곳끼리는_주소가_달라도_가까우면_묶는다() {
        assertThat(names(
            source("1", "성심당 대전역점1", "중앙로 215, 1층", 0),
            source("3", "성심당 대전역점3", "역전1길 47", 194),
            source("4", "성심당 대전역점4", "역전1길 41", 182))).containsExactly("성심당 대전역점");
    }

    @Test
    void 번호가_붙어도_멀면_다른_매장이다() {
        assertThat(names(source("1", "하레하레 도안점3", "원도안로 15", 0), source("2", "하레하레 도안점4", "도안동로 12", 242)))
            .containsExactlyInAnyOrder("하레하레 도안점3", "하레하레 도안점4");
    }

    @Test
    void 이름만_같고_주소가_다르면_가까워도_묶지_않는다() {
        assertThat(names(source("1", "빵공장", "양지7길 22", 0), source("2", "빵공장", "성정로 64", 100))).hasSize(2);
    }

    @Test
    void 이름의_일부인_숫자는_지우지_않는다() {
        assertThat(names(source("1", "브레드05", "국제금융로 22, 1층", 0), source("2", "브레드05", "국제금융로 22, 지하1층", 0)))
            .containsExactly("브레드05");
        assertThat(names(source("1", "카페 1984", "중앙로 1", 0))).containsExactly("카페 1984");
        assertThat(names(source("1", "1984", "중앙로 1", 0))).containsExactly("1984");
    }

    @Test
    void 이미_저장한_곳을_대표로_고른다() {
        var shops = SplitBakeries.group(
            List.of(source("1", "빵집1", "중앙로 1", 0), source("2", "빵집2", "중앙로 1", 0)), Set.of("2")::contains);

        assertThat(shops).singleElement().satisfies(shop -> {
            assertThat(shop.bakery().publicDataId()).isEqualTo("2");
            assertThat(shop.bakery().name()).isEqualTo("빵집");
            assertThat(shop.duplicateIds()).containsExactly("1");
        });
    }

    private static List<String> names(PublicBakery... bakeries) {
        return SplitBakeries.group(List.of(bakeries), id -> false).stream().map(shop -> shop.bakery().name()).toList();
    }

    /** 북쪽으로 meters만큼 떨어진 곳 */
    private static PublicBakery source(String id, String name, String address, double meters) {
        return new PublicBakery(id, name, "대전광역시 동구 " + address, "대전", "동구", null,
            BigDecimal.valueOf(36.33 + meters / 111_320), new BigDecimal("127.43"));
    }
}
