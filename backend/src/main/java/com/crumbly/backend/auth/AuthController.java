package com.crumbly.backend.auth;

import com.crumbly.backend.user.WithdrawalService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final GoogleAccountService accounts;
    private final WithdrawalService withdrawals;

    public AuthController(GoogleAccountService accounts, WithdrawalService withdrawals) {
        this.accounts = accounts;
        this.withdrawals = withdrawals;
    }

    @GetMapping("/me")
    public SessionProfile currentMember(@AuthenticationPrincipal OidcUser user, CsrfToken csrf) {
        var member = accounts.getCurrent(user);
        return new SessionProfile(member.id(), member.nickname(), member.avatar(), member.photoUrl(),
            csrf.getHeaderName(), csrf.getToken());
    }

    /** 탈퇴하고 로그아웃한다. */
    @DeleteMapping("/me")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void withdraw(@AuthenticationPrincipal OidcUser user, HttpServletRequest request, HttpServletResponse response) {
        withdrawals.withdraw(accounts.getCurrent(user).id());
        new SecurityContextLogoutHandler().logout(request, response, null);
    }

    public record SessionProfile(
        long id, String nickname, String avatar, String photoUrl, String csrfHeader, String csrfToken
    ) {}
}
