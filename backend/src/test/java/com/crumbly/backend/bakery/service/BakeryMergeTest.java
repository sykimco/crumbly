package com.crumbly.backend.bakery.service;

import com.crumbly.backend.TestData;
import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.StopRequest;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.course.service.CourseService;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

/** 한 매장의 여러 신고를 합치는 과정을 실제 DB로 확인한다. 롤백을 보려고 테스트를 트랜잭션으로 감싸지 않는다. */
@SpringBootTest
@ActiveProfiles("test")
class BakeryMergeTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private BakeryRepository bakeries;
    @Autowired private BakerySyncService sync;
    @Autowired private CourseService courses;

    private final String run = UUID.randomUUID().toString().substring(0, 8);
    private long user;
    private long other;

    private PublicBakery one;
    private PublicBakery two;
    private PublicBakery three;
    private PublicBakery four;

    @BeforeEach
    void setUp() {
        user = TestData.user(jdbc);
        other = TestData.user(jdbc);
        one = source("1", "성심당 대전역점1", "대전광역시 동구 중앙로 215, 1층 (정동)", "36.3322", "127.4341");
        two = source("2", "성심당 대전역점2", "대전광역시 동구 중앙로 215, 2층 (정동)", "36.3322", "127.4341");
        three = source("3", "성심당 대전역점3", "대전광역시 동구 역전1길 47, 1층 (정동)", "36.3307", "127.4335");
        four = source("4", "성심당 대전역점4", "대전광역시 동구 역전1길 41, 1층 (정동)", "36.3308", "127.4334");
    }

    @AfterEach
    void cleanUp() {
        jdbc.update("DELETE FROM review WHERE user_id IN (?, ?)", user, other);
        jdbc.update("DELETE FROM course WHERE user_id IN (?, ?)", user, other);
        jdbc.update("DELETE FROM bakery WHERE public_data_id LIKE ?", run + "%");
        jdbc.update("DELETE FROM users WHERE id IN (?, ?)", user, other);
    }

    @Test
    void fourReportsOfOneShopBecomeOneBakery() {
        receive(one, two, three, four);

        assertThat(names()).containsExactly("성심당 대전역점");
    }

    @Test
    void numbersInRealNamesAndDifferentShopsStay() {
        receive(
            source("a", "브레드05", "서울특별시 영등포구 국제금융로 22, 1층", "37.5210", "126.9270"),
            source("b", "카페 1984", "서울특별시 마포구 동교로 194", "37.5570", "126.9230"),
            source("c", "빵공장", "충청남도 천안시 동남구 양지7길 22", "36.8000", "127.1500"),
            source("d", "빵공장", "충청남도 천안시 동남구 성정로 64", "36.8009", "127.1500"),
            source("e", "하레하레 도안점3", "대전광역시 서구 원도안로 15", "36.3300", "127.3400"),
            source("f", "하레하레 도안점4", "대전광역시 서구 도안동로 12", "36.3322", "127.3400"));

        assertThat(names()).containsExactlyInAnyOrder(
            "브레드05", "카페 1984", "빵공장", "빵공장", "하레하레 도안점3", "하레하레 도안점4");
    }

    @Test
    void recordsMoveToTheRemainingBakery() {
        long keep = saved(one);
        long merged = saved(two);
        long course = course(merged, saved(source("z", "다른 빵집", "대전광역시 중구 중앙로 1", "36.3270", "127.4270")));
        review(user, merged);
        favorite(user, merged);
        favorite(other, keep);
        favorite(other, merged);

        receive(one, two, source("z", "다른 빵집", "대전광역시 중구 중앙로 1", "36.3270", "127.4270"));

        assertThat(bakeries.existsById(merged)).isFalse();
        assertThat(count("review", keep)).isEqualTo(1);
        assertThat(count("bakery_favorite", keep)).isEqualTo(2);
        assertThat(jdbc.queryForList("SELECT bakery_id FROM course_bakery WHERE course_id = ? ORDER BY visit_order", Long.class, course))
            .hasSize(2).first().isEqualTo(keep);
    }

    @Test
    void bothReviewsOfOneMemberAreKept() {
        long keep = saved(one);
        long merged = saved(two);
        review(user, keep);
        review(user, merged);
        review(other, merged);

        receive(one, two);
        receive(one, two);

        // 옮길 수 없는 리뷰 한 건 때문에 합친 쪽도 지우지 않고 폐업으로 남긴다.
        assertThat(count("review", keep)).isEqualTo(2);
        assertThat(count("review", merged)).isEqualTo(1);
        assertThat(bakeries.findById(merged).orElseThrow().isClosed()).isTrue();
        assertThat(names()).containsExactly("성심당 대전역점");
    }

    @Test
    void courseWithBothBakeriesKeepsBothStops() {
        long keep = saved(one);
        long merged = saved(two);
        long course = course(keep, merged);

        receive(one, two);

        assertThat(jdbc.queryForList("SELECT bakery_id FROM course_bakery WHERE course_id = ? ORDER BY visit_order", Long.class, course))
            .containsExactly(keep, merged);
        assertThat(bakeries.findById(merged).orElseThrow().isClosed()).isTrue();
        assertThat(names()).containsExactly("성심당 대전역점");
    }

    @Test
    void nextSyncDoesNotCreateDuplicates() {
        receive(one, two, three, four);
        var first = ids();
        receive(one, two, three, four);
        receive(four, three, two, one);

        assertThat(ids()).isEqualTo(first).hasSize(1);
        assertThat(names()).containsExactly("성심당 대전역점");
    }

    @Test
    void failureRollsBackTheMerge() {
        long keep = saved(one);
        long merged = saved(two);
        long broken = saved(source("z", "다른 빵집", "대전광역시 중구 중앙로 1", "36.3270", "127.4270"));
        review(user, merged);

        // 이름이 칸보다 길어 마지막에 저장할 때 실패한다.
        assertThatThrownBy(() -> receive(one, two, source("z", "가".repeat(101), "대전광역시 중구 중앙로 1", "36.3270", "127.4270")))
            .isInstanceOf(RuntimeException.class);

        assertThat(bakeries.existsById(merged)).isTrue();
        assertThat(count("review", merged)).isEqualTo(1);
        assertThat(count("review", keep)).isZero();
        assertThat(bakeries.findById(keep).orElseThrow().getName()).isEqualTo("성심당 대전역점1");
        assertThat(bakeries.findById(broken).orElseThrow().getName()).isEqualTo("다른 빵집");
    }

    @Test
    void recordsStayVisibleWhenOnlyTheMainReportCloses() {
        receive(one, two, three, four);
        long shop = ids().get(0);
        review(user, shop);

        receive(two, three, four);

        assertThat(ids()).containsExactly(shop);
        assertThat(names()).containsExactly("성심당 대전역점");
        assertThat(count("review", shop)).isEqualTo(1);
    }

    @Test
    void newReportJoinsTheShopAfterTheMainReportCloses() {
        receive(one, two, three, four);
        long shop = ids().get(0);

        receive(two, three, source("5", "성심당 대전역점5", "대전광역시 동구 역전1길 45, 1층 (정동)", "36.3307", "127.4335"));
        receive(source("5", "성심당 대전역점5", "대전광역시 동구 역전1길 45, 1층 (정동)", "36.3307", "127.4335"));

        assertThat(ids()).containsExactly(shop);
    }

    @Test
    void shopReopensAfterAllReportsClosed() {
        var elsewhere = source("z", "다른 빵집", "대전광역시 중구 중앙로 1", "36.3270", "127.4270");
        receive(one, two, three, four, elsewhere);
        long shop = ids().get(0);

        receive(elsewhere);
        assertThat(bakeries.findById(shop).orElseThrow().isClosed()).isTrue();

        receive(one, two, three, four, elsewhere);
        assertThat(names()).containsExactlyInAnyOrder("성심당 대전역점", "다른 빵집");
        assertThat(bakeries.findById(shop).orElseThrow().isClosed()).isFalse();
    }

    private void receive(PublicBakery... sources) {
        sync.sync(new PublicBakeryList(
            Arrays.stream(sources).map(PublicBakery::publicDataId).collect(Collectors.toSet()), List.of(sources), List.of()));
    }

    /** 합치는 기능이 생기기 전처럼 신고 하나를 빵집 하나로 저장한다. */
    private long saved(PublicBakery source) {
        return bakeries.save(new Bakery(source, false)).getId();
    }

    private long course(long firstId, long secondId) {
        return courses.create(user, new PlanRequest("테스트 코스", "", null, null, Transport.WALK, List.of(),
            List.of(new StopRequest(firstId, null), new StopRequest(secondId, null)), null, true));
    }

    private void review(long userId, long bakeryId) {
        jdbc.update("INSERT INTO review (user_id, bakery_id, rating, review_content) VALUES (?, ?, 5, '맛있어요')", userId, bakeryId);
    }

    private void favorite(long userId, long bakeryId) {
        jdbc.update("INSERT INTO bakery_favorite (user_id, bakery_id) VALUES (?, ?)", userId, bakeryId);
    }

    private long count(String table, long bakeryId) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM " + table + " WHERE bakery_id = ?", Long.class, bakeryId);
    }

    private List<String> names() {
        return jdbc.queryForList("SELECT name FROM bakery WHERE public_data_id LIKE ? AND closed_at IS NULL ORDER BY id", String.class, run + "%");
    }

    private List<Long> ids() {
        return jdbc.queryForList("SELECT id FROM bakery WHERE public_data_id LIKE ? AND closed_at IS NULL ORDER BY id", Long.class, run + "%");
    }

    private PublicBakery source(String id, String name, String address, String latitude, String longitude) {
        String region = address.startsWith("서울") ? "서울" : address.startsWith("충청남도") ? "충남" : "대전";
        return new PublicBakery(run + id, name, address, region, address.split(" ")[1], null, new BigDecimal(latitude), new BigDecimal(longitude));
    }
}
