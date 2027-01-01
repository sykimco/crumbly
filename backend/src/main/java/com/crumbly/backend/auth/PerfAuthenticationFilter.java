package com.crumbly.backend.auth;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.boot.web.servlet.FilterRegistrationBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Profile;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.oidc.OidcIdToken;
import org.springframework.security.oauth2.core.oidc.user.DefaultOidcUser;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.List;
import java.util.Map;

/** Only the isolated performance profile may impersonate seeded Google subjects. */
@Component
@Profile("perf")
@ConditionalOnProperty(name = "crumbly.perf.enabled", havingValue = "true")
public class PerfAuthenticationFilter extends OncePerRequestFilter {
    private final byte[] secret;

    public PerfAuthenticationFilter(@Value("${crumbly.perf.token:}") String token) {
        if (token.length() < 32) throw new IllegalStateException("Performance token must be at least 32 characters");
        this.secret = token.getBytes(StandardCharsets.UTF_8);
    }

    @Bean
    FilterRegistrationBean<PerfAuthenticationFilter> perfFilterRegistration() {
        var registration = new FilterRegistrationBean<>(this);
        registration.setEnabled(false);
        return registration;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String subject = request.getHeader("X-Perf-Subject");
        if (subject == null) {
            chain.doFilter(request, response);
            return;
        }
        String supplied = request.getHeader("X-Perf-Token");
        if (supplied == null || !MessageDigest.isEqual(secret, supplied.getBytes(StandardCharsets.UTF_8))
                || !subject.matches("perf-[1-9][0-9]{0,8}")) {
            response.sendError(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }
        var now = Instant.now();
        var idToken = new OidcIdToken("perf", now, now.plusSeconds(3600), Map.of("sub", subject));
        var user = new DefaultOidcUser(List.of(new SimpleGrantedAuthority("ROLE_USER")), idToken);
        var authentication = new OAuth2AuthenticationToken(user, user.getAuthorities(), "google");
        var context = SecurityContextHolder.createEmptyContext();
        context.setAuthentication(authentication);
        SecurityContextHolder.setContext(context);
        try {
            chain.doFilter(request, response);
        } finally {
            SecurityContextHolder.clearContext();
        }
    }
}
