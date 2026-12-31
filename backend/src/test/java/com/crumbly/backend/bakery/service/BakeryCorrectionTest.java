package com.crumbly.backend.bakery.service;

import com.crumbly.backend.TestData;
import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.dto.BakeryEditRequest;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class BakeryCorrectionTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private EntityManager entityManager;
    @Autowired private BakeryRepository bakeries;
    @Autowired private BakerySyncService sync;
    @Autowired private BakeryEditService edits;
    @Autowired private BakeryDuplicateService duplicates;

    private long admin;
    private Bakery first;
    private Bakery second;

    @BeforeEach
    void setUp() {
        admin = TestData.user(jdbc);
        first = TestData.bakery(bakeries, "가나다 제과", new BigDecimal("36.3271000"));
        second = TestData.bakery(bakeries, "라마바 제과", new BigDecimal("36.3371000"));
    }

    @Test
    void nextSyncKeepsCorrectedFieldsAndUpdatesTheRest() {
        edits.edit(admin, first.getId(), request(first, "고친 이름", false));
        flush();

        receive(rename(first, "공공데이터 이름", "042-111-1111"), second.toSource());

        var saved = bakeries.findById(first.getId()).orElseThrow();
        assertThat(saved.getName()).isEqualTo("고친 이름");
        assertThat(saved.getPhoneNumber()).isEqualTo("042-111-1111");
        assertThat(edits.get(first.getId()).correctedFields()).containsExactly("name");
    }

    @Test
    void bakeryClosedByAdminStaysClosedAfterSync() {
        edits.edit(admin, first.getId(), request(first, first.getName(), true));
        flush();

        receive(first.toSource(), second.toSource());

        assertThat(bakeries.findById(first.getId()).orElseThrow().isClosed()).isTrue();
    }

    @Test
    void resetFieldsFollowPublicDataAgain() {
        edits.edit(admin, first.getId(), request(first, "고친 이름", false));
        edits.reset(admin, first.getId());
        flush();

        receive(rename(first, "공공데이터 이름", null), second.toSource());

        assertThat(bakeries.findById(first.getId()).orElseThrow().getName()).isEqualTo("공공데이터 이름");
    }

    @Test
    void mergedBakeryDoesNotComeBackAndKeepsTheOtherOpen() {
        var removed = second.toSource();
        jdbc.update("INSERT INTO review (user_id, bakery_id, rating, review_content) VALUES (?, ?, 5, '맛있어요')",
            admin, second.getId());
        assertThat(duplicates.merge(admin, first.getId(), second.getId())).isTrue();
        flush();

        // 합친 쪽의 신고만 영업 중으로 남아도 남긴 빵집은 문을 닫지 않는다.
        receive(removed);

        assertThat(bakeries.existsById(second.getId())).isFalse();
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM bakery WHERE public_data_id = ?", Long.class, removed.publicDataId()))
            .isZero();
        assertThat(bakeries.findById(first.getId()).orElseThrow().isClosed()).isFalse();
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM review WHERE bakery_id = ?", Long.class, first.getId())).isEqualTo(1L);
    }

    private void receive(PublicBakery... sources) {
        sync.sync(new PublicBakeryList(
            Arrays.stream(sources).map(PublicBakery::publicDataId).collect(Collectors.toSet()), List.of(sources), List.of()));
        flush();
    }

    private void flush() {
        entityManager.flush();
        entityManager.clear();
    }

    private static PublicBakery rename(Bakery bakery, String name, String phoneNumber) {
        return new PublicBakery(bakery.getPublicDataId(), name, bakery.getAddress(), bakery.getRegion(), bakery.getDistrict(),
            phoneNumber, bakery.getLatitude(), bakery.getLongitude());
    }

    private static BakeryEditRequest request(Bakery bakery, String name, boolean closed) {
        return new BakeryEditRequest(name, bakery.getAddress(), "", bakery.getLatitude(), bakery.getLongitude(), closed);
    }
}
