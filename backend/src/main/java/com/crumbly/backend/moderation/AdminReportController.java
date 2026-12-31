package com.crumbly.backend.moderation;

import com.crumbly.backend.auth.GoogleAccountService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** 받은 신고를 처리하는 관리 API. 숨기고 끝낼 때는 AdminContentController의 숨기기를 쓴다. */
@RestController
@RequestMapping("/api/admin/reports")
public class AdminReportController {

    private final ReportService reports;
    private final GoogleAccountService accounts;

    public AdminReportController(ReportService reports, GoogleAccountService accounts) {
        this.reports = reports;
        this.accounts = accounts;
    }

    @GetMapping
    public List<ReportGroup> getGroups(@RequestParam(defaultValue = "true") boolean open) {
        return reports.getGroups(open);
    }

    @GetMapping("/open-count")
    public long countOpen() {
        return reports.countOpen();
    }

    @PutMapping("/{type}/{id}/checking")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void markChecking(@AuthenticationPrincipal OidcUser user, @PathVariable ContentType type, @PathVariable long id) {
        reports.markChecking(accounts.getCurrent(user).id(), new ContentRef(type, id));
    }

    @PutMapping("/{type}/{id}/dismissed")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void dismiss(@AuthenticationPrincipal OidcUser user, @PathVariable ContentType type, @PathVariable long id) {
        reports.dismiss(accounts.getCurrent(user).id(), new ContentRef(type, id));
    }
}
