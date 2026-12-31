package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.service.SimilarBakeries.Clue;
import com.crumbly.backend.bakery.service.SimilarBakeries.Shop;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

class SimilarBakeriesTest {

    @Test
    void findsSpacingDifferencesInTheSameBuilding() {
        var found = SimilarBakeries.find(List.of(
            shop(1, "버터하우스 둔산점", "대전광역시 서구 둔산로 31, 1층", 36.35),
            shop(2, "버터 하우스 둔산", "대전광역시 서구 둔산로 31 (둔산동)", 36.35)));

        assertThat(found).singleElement().satisfies(match -> assertThat(match.clue()).isEqualTo(Clue.SAME_BUILDING));
    }

    @Test
    void ignoresDifferentShopsInTheSameBuilding() {
        assertThat(SimilarBakeries.find(List.of(
            shop(1, "소금빵집", "대전광역시 서구 둔산로 31", 36.35),
            shop(2, "식빵공방", "대전광역시 서구 둔산로 31", 36.35)))).isEmpty();
    }

    @Test
    void sameNameCountsOnlyWhenTheShopsAreNear() {
        assertThat(SimilarBakeries.find(List.of(
            shop(1, "밀밭상회", "대전광역시 중구 은행로 1", 36.3300),
            shop(2, "밀밭상회", "대전광역시 중구 은행로 3", 36.3303),
            shop(3, "밀밭상회", "대전광역시 유성구 대학로 9", 36.3600))))
            .singleElement().satisfies(match -> {
                assertThat(match.clue()).isEqualTo(Clue.SAME_NAME_NEARBY);
                assertThat(match.pair().first()).isEqualTo(1);
                assertThat(match.pair().second()).isEqualTo(2);
            });
    }

    private static Shop shop(long id, String name, String address, double latitude) {
        return new Shop(id, name, address, latitude, 127.38);
    }
}
