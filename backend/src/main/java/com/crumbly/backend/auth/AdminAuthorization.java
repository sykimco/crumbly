package com.crumbly.backend.auth;

import org.springframework.security.authorization.AuthorizationDecision;
import org.springframework.security.authorization.AuthorizationManager;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.access.intercept.RequestAuthorizationContext;
import org.springframework.stereotype.Component;

import java.util.function.Supplier;

/**
 * 관리 API를 관리자에게만 연다. 로그인할 때의 권한을 세션에 담아 두지 않고 요청마다 DB를 보므로,
 * 권한을 빼면 이미 로그인한 사람도 바로 막힌다.
 */
@Component
public class AdminAuthorization implements AuthorizationManager<RequestAuthorizationContext> {

    private final GoogleAccountService accounts;
    private final AdminMembers admins;

    public AdminAuthorization(GoogleAccountService accounts, AdminMembers admins) {
        this.accounts = accounts;
        this.admins = admins;
    }

    @Override
    public AuthorizationDecision authorize(
            Supplier<? extends Authentication> authentication, RequestAuthorizationContext context
    ) {
        var current = authentication.get();
        boolean allowed = current != null && current.getPrincipal() instanceof OidcUser user
            && accounts.find(user.getSubject()).filter(member -> admins.isAdmin(member.id())).isPresent();
        return new AuthorizationDecision(allowed);
    }
}
