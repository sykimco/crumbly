package com.crumbly.backend.auth;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;

import java.util.concurrent.atomic.AtomicBoolean;

import static org.assertj.core.api.Assertions.assertThat;

class PerfAuthenticationFilterTest {
    private static final String TOKEN = "a-long-test-secret-that-is-at-least-32-characters";
    private final PerfAuthenticationFilter filter = new PerfAuthenticationFilter(TOKEN);

    @AfterEach
    void clearContext() {
        SecurityContextHolder.clearContext();
    }

    @Test
    void rejectsInvalidSecretWithoutReachingApplication() throws Exception {
        var request = new MockHttpServletRequest("GET", "/api/auth/me");
        request.addHeader("X-Perf-Subject", "perf-1");
        request.addHeader("X-Perf-Token", "wrong");
        var response = new MockHttpServletResponse();
        var reached = new AtomicBoolean();

        filter.doFilter(request, response, (req, res) -> reached.set(true));

        assertThat(response.getStatus()).isEqualTo(401);
        assertThat(reached).isFalse();
    }

    @Test
    void authenticatesSeededSubjectOnlyForCurrentRequest() throws Exception {
        var request = new MockHttpServletRequest("GET", "/api/auth/me");
        request.addHeader("X-Perf-Subject", "perf-1");
        request.addHeader("X-Perf-Token", TOKEN);
        var response = new MockHttpServletResponse();
        var subject = new StringBuilder();

        filter.doFilter(request, response, (req, res) -> {
            var principal = (OidcUser) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            subject.append(principal.getSubject());
        });

        assertThat(subject).hasToString("perf-1");
        assertThat(SecurityContextHolder.getContext().getAuthentication()).isNull();
    }
}
