package com.crumbly.backend.auth;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final GoogleAccountService accounts;

    public AuthController(GoogleAccountService accounts) {
        this.accounts = accounts;
    }

    @GetMapping("/me")
    public SessionProfile currentMember(@AuthenticationPrincipal OidcUser user, CsrfToken csrf) {
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        var member = accounts.find(user.getSubject())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
        return new SessionProfile(member.id(), member.nickname(), csrf.getHeaderName(), csrf.getToken());
    }

    public record SessionProfile(long id, String nickname, String csrfHeader, String csrfToken) {}
}
