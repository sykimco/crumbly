package com.crumbly.backend.bakery.service;

import com.crumbly.backend.TestData;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.StopRequest;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.course.service.CourseService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class BakeryPersistenceTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private BakeryRepository bakeries;
    @Autowired private BakerySyncService sync;
    @Autowired private CourseService courses;
    @Autowired private EntityManager entityManager;

    @Test
    void closingAndReopeningPreservesCourseAndReviewReferences() {
        long owner = TestData.user(jdbc);
        var closing = TestData.bakery(bakeries, "잠시 문 닫은 빵집", new BigDecimal("36.3271000"));
        var open = TestData.bakery(bakeries, "계속 영업하는 빵집", new BigDecimal("36.3320000"));
        long courseId = courses.create(owner, new PlanRequest("테스트 코스", "", null, null,
            Transport.WALK, List.of(), List.of(new StopRequest(closing.getId(), null),
                new StopRequest(open.getId(), null)), null, true));
        jdbc.update("INSERT INTO review (user_id, bakery_id, rating, review_content) VALUES (?, ?, ?, ?)",
            owner, closing.getId(), 5, "맛있어요");
        entityManager.flush();

        sync.sync(new PublicBakeryList(Set.of(open.getPublicDataId()), List.of(open.toSource()), List.of()));
        entityManager.flush();
        entityManager.clear();

        assertThat(bakeries.findById(closing.getId()).orElseThrow().isClosed()).isTrue();
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM review WHERE bakery_id = ?", Long.class, closing.getId()))
            .isEqualTo(1L);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM course_bakery WHERE course_id = ? AND bakery_id = ?",
            Long.class, courseId, closing.getId())).isEqualTo(1L);

        sync.sync(new PublicBakeryList(Set.of(closing.getPublicDataId(), open.getPublicDataId()),
            List.of(closing.toSource(), open.toSource()), List.of()));
        entityManager.flush();
        entityManager.clear();
        assertThat(bakeries.findById(closing.getId()).orElseThrow().isClosed()).isFalse();
    }
}
