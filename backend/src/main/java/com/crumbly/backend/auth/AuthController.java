package com.crumbly.backend.auth;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final GoogleAccountService accounts;

    public AuthController(GoogleAccountService accounts) {
        this.accounts = accounts;
    }

    @GetMapping("/me")
    public SessionProfile currentMember(@AuthenticationPrincipal OidcUser user, CsrfToken csrf) {
        var member = accounts.getCurrent(user);
        return new SessionProfile(member.id(), member.nickname(), csrf.getHeaderName(), csrf.getToken());
    }

    public record SessionProfile(long id, String nickname, String csrfHeader, String csrfToken) {}
}
