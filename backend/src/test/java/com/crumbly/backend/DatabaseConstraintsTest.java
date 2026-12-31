package com.crumbly.backend;

import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.user.FollowService;
import org.flywaydb.core.Flyway;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class DatabaseConstraintsTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private BakeryRepository bakeries;
    @Autowired private FollowService follows;
    @Autowired private Flyway flyway;

    @Test
    void latestMigrationAppliesToMySql() {
        assertThat(flyway.info().current().getVersion().getVersion()).isEqualTo("25");
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM information_schema.tables "
            + "WHERE table_schema = DATABASE() AND table_name IN ('review_shop_point', 'notification', 'content_image')",
            Long.class)).isEqualTo(3L);
    }

    @Test
    void memberCanReviewEachBakeryOnlyOnce() {
        long userId = TestData.user(jdbc);
        long bakeryId = TestData.bakery(bakeries, "리뷰 빵집", new BigDecimal("36.3271000")).getId();
        jdbc.update("INSERT INTO review (user_id, bakery_id, rating, review_content) VALUES (?, ?, ?, ?)",
            userId, bakeryId, 5, "첫 리뷰");

        assertThatThrownBy(() -> jdbc.update(
            "INSERT INTO review (user_id, bakery_id, rating, review_content) VALUES (?, ?, ?, ?)",
            userId, bakeryId, 4, "중복 리뷰"))
            .isInstanceOf(DataIntegrityViolationException.class);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM review WHERE user_id = ? AND bakery_id = ?",
            Long.class, userId, bakeryId)).isEqualTo(1L);
    }

    @Test
    void duplicateFollowCreatesOneRelationAndNotification() {
        long follower = TestData.user(jdbc);
        long followed = TestData.user(jdbc);

        follows.follow(follower, followed);
        follows.follow(follower, followed);

        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM user_follow WHERE follower_id = ? AND following_id = ?",
            Long.class, follower, followed)).isEqualTo(1L);
        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM notification WHERE recipient_id = ? AND actor_id = ? "
            + "AND type = 'FOLLOW'", Long.class, followed, follower)).isEqualTo(1L);
    }
}
