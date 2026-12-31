package com.crumbly.backend.user;

import com.crumbly.backend.TestData;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class UserRestrictionsTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private UserRestrictions restrictions;
    @Autowired private AdminUserService users;

    @Test
    void restrictionEndsWhenItsTimePasses() {
        long admin = TestData.user(jdbc);
        long member = TestData.user(jdbc);
        users.restrict(admin, member, 7, "광고 글을 여러 번 올렸어요.");
        assertThat(restrictions.findCurrent(member)).isPresent();

        jdbc.update("UPDATE user_restriction SET ends_at = '2020-01-01 00:00:00' WHERE user_id = ?", member);
        assertThat(restrictions.findCurrent(member)).isEmpty();
    }

    @Test
    void newRestrictionReplacesTheOldOneAndCanBeReleased() {
        long admin = TestData.user(jdbc);
        long member = TestData.user(jdbc);
        users.restrict(admin, member, 3, "첫 번째");
        users.restrict(admin, member, null, "두 번째");

        assertThat(restrictions.findCurrent(member)).get()
            .satisfies(current -> assertThat(current.until()).isNull())
            .satisfies(current -> assertThat(current.reason()).isEqualTo("두 번째"));

        users.release(admin, member);
        assertThat(restrictions.findCurrent(member)).isEmpty();
        assertThat(restrictions.findAll(member)).hasSize(2);
    }

    @Test
    void adminCannotBeRestricted() {
        long admin = TestData.user(jdbc);
        jdbc.update("INSERT INTO admin_member (user_id, granted_at) VALUES (?, NOW())", admin);
        assertThatThrownBy(() -> users.restrict(admin, admin, 3, "이유")).hasMessageContaining("409");
    }
}
