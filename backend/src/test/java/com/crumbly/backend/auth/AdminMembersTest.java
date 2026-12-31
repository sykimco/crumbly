package com.crumbly.backend.auth;

import com.crumbly.backend.TestData;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.user.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class AdminMembersTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private JdbcClient jdbcClient;
    @Autowired private UserService users;
    @Autowired private AdminLog log;

    private final GoogleAccountService accounts = mock(GoogleAccountService.class);
    private AdminMembers admins;
    private long memberId;

    @BeforeEach
    void setUp() {
        admins = new AdminMembers(jdbcClient, accounts, users, log, "first@example.com, Second@Example.com");
        memberId = TestData.user(jdbc);
    }

    @Test
    void listedAndVerifiedEmailBecomesAdminOnLogin() {
        admins.grantIfListed(login("second@example.com", true));
        assertThat(admins.isAdmin(memberId)).isTrue();
    }

    @Test
    void unverifiedOrUnlistedEmailStaysOrdinary() {
        admins.grantIfListed(login("first@example.com", false));
        admins.grantIfListed(login("other@example.com", true));
        assertThat(admins.isAdmin(memberId)).isFalse();
    }

    @Test
    void adminCannotRevokeOwnRole() {
        admins.grant(TestData.user(jdbc), memberId);
        assertThatThrownBy(() -> admins.revoke(memberId, memberId)).hasMessageContaining("409");
        assertThat(admins.isAdmin(memberId)).isTrue();
    }

    @Test
    void adminFromEnvironmentCannotBeRevokedOnScreen() {
        jdbc.update("UPDATE users SET email = 'first@example.com' WHERE id = ?", memberId);
        admins.grantIfListed(login("first@example.com", true));
        assertThatThrownBy(() -> admins.revoke(TestData.user(jdbc), memberId)).hasMessageContaining("409");
    }

    private OidcUser login(String email, boolean verified) {
        var user = mock(OidcUser.class);
        when(user.getSubject()).thenReturn("google-subject");
        when(user.getEmail()).thenReturn(email);
        when(user.getEmailVerified()).thenReturn(verified);
        when(accounts.find("google-subject"))
            .thenReturn(Optional.of(new GoogleAccountService.Member(memberId, "민지", "soft_bread", null)));
        return user;
    }
}
