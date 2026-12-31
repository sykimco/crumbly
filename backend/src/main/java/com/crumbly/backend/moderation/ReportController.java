package com.crumbly.backend.moderation;

import com.crumbly.backend.auth.GoogleAccountService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** 회원이 글을 신고한다. */
@RestController
@RequestMapping("/api/reports")
public class ReportController {

    private final ReportService reports;
    private final GoogleAccountService accounts;

    public ReportController(ReportService reports, GoogleAccountService accounts) {
        this.reports = reports;
        this.accounts = accounts;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void report(@AuthenticationPrincipal OidcUser user, @Valid @RequestBody ReportRequest request) {
        reports.report(accounts.getCurrent(user).id(), request);
    }

    /** 내가 신고한 글. 화면이 '신고했어요'를 보여줄 때 쓴다. */
    @GetMapping("/mine")
    public List<ContentRef> getMine(@AuthenticationPrincipal OidcUser user) {
        return reports.getReportedBy(accounts.getCurrent(user).id());
    }
}
