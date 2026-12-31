package com.crumbly.backend.bakery.controller;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.bakery.client.PublicBakeryList.Skipped;
import com.crumbly.backend.bakery.dto.AdminBakeryResponse;
import com.crumbly.backend.bakery.dto.BakeryEditRequest;
import com.crumbly.backend.bakery.repository.BakerySyncHistory;
import com.crumbly.backend.bakery.service.BakeryDuplicateService;
import com.crumbly.backend.bakery.service.BakeryEditService;
import com.crumbly.backend.bakery.service.BakerySyncJob;
import com.crumbly.backend.common.PageResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/** 빵집을 받은 결과를 보고, 겹친 곳을 합치고, 틀린 정보를 고치는 관리 API */
@RestController
@RequestMapping("/api/admin/bakeries")
public class AdminBakeryController {

    private static final int RUN_SIZE = 10;
    private static final int SKIP_SIZE = 10;

    private final BakerySyncJob job;
    private final BakerySyncHistory history;
    private final BakeryDuplicateService duplicates;
    private final BakeryEditService edits;
    private final GoogleAccountService accounts;

    public AdminBakeryController(
            BakerySyncJob job, BakerySyncHistory history, BakeryDuplicateService duplicates, BakeryEditService edits,
            GoogleAccountService accounts
    ) {
        this.job = job;
        this.history = history;
        this.duplicates = duplicates;
        this.edits = edits;
        this.accounts = accounts;
    }

    @GetMapping("/sync")
    public SyncStatus getSyncStatus() {
        return new SyncStatus(job.isRunning(), history.findRecent(RUN_SIZE));
    }

    /** 바로 응답하고 뒤에서 받는다. */
    @PostMapping("/sync")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void startSync() {
        if (!job.isConfigured()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "공공데이터 인증키가 없어 받을 수 없습니다.");
        }
        job.startInBackground();
    }

    @GetMapping("/skipped")
    public PageResponse<Skipped> getSkipped(@RequestParam(defaultValue = "0") int page) {
        return history.findUnsaved(Math.max(page, 0), SKIP_SIZE);
    }

    @PostMapping("/skipped/{publicDataId}")
    @ResponseStatus(HttpStatus.CREATED)
    public AdminBakeryResponse add(
            @AuthenticationPrincipal OidcUser user, @PathVariable String publicDataId, @Valid @RequestBody BakeryEditRequest request
    ) {
        return edits.add(adminId(user), publicDataId, request);
    }

    @GetMapping("/duplicates")
    public BakeryDuplicateService.Duplicates getDuplicates() {
        return duplicates.findDuplicates();
    }

    @PostMapping("/duplicates/merge")
    public MergeResult merge(@AuthenticationPrincipal OidcUser user, @RequestBody MergeRequest request) {
        return new MergeResult(duplicates.merge(adminId(user), request.keepId(), request.removeId()));
    }

    @PostMapping("/duplicates/keep-apart")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void keepApart(@AuthenticationPrincipal OidcUser user, @RequestBody PairRequest request) {
        duplicates.keepApart(adminId(user), request.oneId(), request.otherId());
    }

    @GetMapping
    public List<AdminBakeryResponse> search(@RequestParam(defaultValue = "") String keyword) {
        return edits.search(keyword);
    }

    @GetMapping("/{bakeryId}")
    public AdminBakeryResponse get(@PathVariable long bakeryId) {
        return edits.get(bakeryId);
    }

    @PutMapping("/{bakeryId}")
    public AdminBakeryResponse edit(
            @AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId, @Valid @RequestBody BakeryEditRequest request
    ) {
        return edits.edit(adminId(user), bakeryId, request);
    }

    @DeleteMapping("/{bakeryId}/correction")
    public AdminBakeryResponse reset(@AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId) {
        return edits.reset(adminId(user), bakeryId);
    }

    private long adminId(OidcUser user) {
        return accounts.getCurrent(user).id();
    }

    public record SyncStatus(boolean running, List<BakerySyncHistory.Run> runs) {
    }

    public record MergeRequest(long keepId, long removeId) {
    }

    /** @param complete 옮기지 못한 기록이 남았으면 false */
    public record MergeResult(boolean complete) {
    }

    public record PairRequest(long oneId, long otherId) {
    }
}
