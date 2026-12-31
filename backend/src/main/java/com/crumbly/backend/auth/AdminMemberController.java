package com.crumbly.backend.auth;

import com.crumbly.backend.audit.AdminLog;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** 관리자 목록과 관리자가 한 일 */
@RestController
@RequestMapping("/api/admin")
public class AdminMemberController {

    private static final int LOG_SIZE = 30;

    private final AdminMembers admins;
    private final AdminLog log;
    private final GoogleAccountService accounts;

    public AdminMemberController(AdminMembers admins, AdminLog log, GoogleAccountService accounts) {
        this.admins = admins;
        this.log = log;
        this.accounts = accounts;
    }

    @GetMapping("/members")
    public List<AdminMembers.AdminMember> getAdmins() {
        return admins.findAll();
    }

    @PutMapping("/members/{userId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void grant(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        admins.grant(accounts.getCurrent(user).id(), userId);
    }

    @DeleteMapping("/members/{userId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void revoke(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        admins.revoke(accounts.getCurrent(user).id(), userId);
    }

    @GetMapping("/logs")
    public List<AdminLog.Entry> getLogs() {
        return log.findRecent(LOG_SIZE);
    }
}
