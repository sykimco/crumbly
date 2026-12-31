package com.crumbly.backend.auth;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.authentication.TestingAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class AdminAuthorizationTest {
    private static final long MEMBER = 7;

    private final GoogleAccountService accounts = mock(GoogleAccountService.class);
    private final AdminMembers admins = mock(AdminMembers.class);
    private final AdminAuthorization authorization = new AdminAuthorization(accounts, admins);
    private final OidcUser user = mock(OidcUser.class);

    @BeforeEach
    void setUp() {
        when(user.getSubject()).thenReturn("google-subject");
        when(accounts.find("google-subject"))
            .thenReturn(Optional.of(new GoogleAccountService.Member(MEMBER, "민지", "soft_bread", null)));
    }

    @Test
    void anonymousVisitorIsDenied() {
        assertThat(isGranted(null)).isFalse();
        assertThat(isGranted(new TestingAuthenticationToken("anonymousUser", null))).isFalse();
    }

    @Test
    void ordinaryMemberIsDenied() {
        assertThat(isGranted(new TestingAuthenticationToken(user, null))).isFalse();
    }

    @Test
    void revokedAdminIsDeniedWithinTheSameSession() {
        var session = new TestingAuthenticationToken(user, null);
        when(admins.isAdmin(MEMBER)).thenReturn(true);
        assertThat(isGranted(session)).isTrue();

        when(admins.isAdmin(MEMBER)).thenReturn(false);
        assertThat(isGranted(session)).isFalse();
    }

    private boolean isGranted(Authentication authentication) {
        return authorization.authorize(() -> authentication, null).isGranted();
    }
}
