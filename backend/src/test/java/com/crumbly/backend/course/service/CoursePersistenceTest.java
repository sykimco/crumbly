package com.crumbly.backend.course.service;

import com.crumbly.backend.TestData;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.StopRequest;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.course.repository.CourseRepository;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class CoursePersistenceTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private BakeryRepository bakeries;
    @Autowired private CourseRepository courses;
    @Autowired private CourseService service;
    @Autowired private CourseReader reader;
    @Autowired private EntityManager entityManager;

    @Test
    void reorderedStopsKeepTheirOrderAfterReload() {
        long owner = TestData.user(jdbc);
        long first = TestData.bakery(bakeries, "첫 빵집", new BigDecimal("36.3271000")).getId();
        long second = TestData.bakery(bakeries, "둘째 빵집", new BigDecimal("36.3320000")).getId();
        long courseId = service.create(owner, plan(true, first, second));

        service.update(owner, courseId, plan(true, second, first));
        entityManager.flush();
        entityManager.clear();

        assertThat(reader.getCourse(courseId, owner).stops()).extracting(stop -> stop.bakeryId())
            .containsExactly(second, first);
        assertThat(courses.findWithStops(courseId).orElseThrow().getStops())
            .extracting(stop -> stop.getVisitOrder()).containsExactly(1, 2);
    }

    @Test
    void privateCourseIsVisibleAndEditableOnlyToOwner() {
        long owner = TestData.user(jdbc);
        long other = TestData.user(jdbc);
        long bakeryId = TestData.bakery(bakeries, "비공개 빵집", new BigDecimal("36.3271000")).getId();
        long courseId = service.create(owner, plan(false, bakeryId));
        entityManager.flush();
        entityManager.clear();

        assertThat(reader.getCourse(courseId, owner).courseId()).isEqualTo(courseId);
        assertThatThrownBy(() -> reader.getCourse(courseId, other)).hasMessageContaining("404");
        assertThatThrownBy(() -> reader.getCourse(courseId, null)).hasMessageContaining("404");
        assertThatThrownBy(() -> service.update(other, courseId, plan(false, bakeryId))).hasMessageContaining("404");
        assertThatThrownBy(() -> service.delete(other, courseId)).hasMessageContaining("404");
        assertThat(reader.getPublicCourses(null, null, other)).noneMatch(course -> course.courseId() == courseId);
    }

    @Test
    void publicCourseIsVisibleToOthersButEditableOnlyByOwner() {
        long owner = TestData.user(jdbc);
        long other = TestData.user(jdbc);
        long first = TestData.bakery(bakeries, "공개 첫 빵집", new BigDecimal("36.3271000")).getId();
        long second = TestData.bakery(bakeries, "공개 둘째 빵집", new BigDecimal("36.3320000")).getId();
        long courseId = service.create(owner, plan(true, first, second));
        entityManager.flush();
        entityManager.clear();

        assertThat(reader.getCourse(courseId, other).courseId()).isEqualTo(courseId);
        assertThat(reader.getPublicCourses(null, null, null)).anyMatch(course -> course.courseId() == courseId);
        assertThatThrownBy(() -> service.update(other, courseId, plan(true, second, first)))
            .hasMessageContaining("404");
    }

    private static PlanRequest plan(boolean isPublic, long... bakeryIds) {
        return new PlanRequest("테스트 코스", "", null, null, Transport.WALK, List.of(),
            java.util.Arrays.stream(bakeryIds).mapToObj(id -> new StopRequest(id, null)).toList(), null, isPublic);
    }
}
