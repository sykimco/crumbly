package com.crumbly.backend.user;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.common.PageResponse;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** 회원을 찾고 이용을 제한하는 관리 API */
@RestController
@RequestMapping("/api/admin/users")
public class AdminUserController {

    private final AdminUserService users;
    private final GoogleAccountService accounts;

    public AdminUserController(AdminUserService users, GoogleAccountService accounts) {
        this.users = users;
        this.accounts = accounts;
    }

    @GetMapping
    public PageResponse<AdminUserService.UserSummary> search(
            @RequestParam(defaultValue = "ALL") AdminUserService.Filter filter,
            @RequestParam(required = false) String keyword, @RequestParam(defaultValue = "0") int page
    ) {
        return users.search(filter, keyword, page);
    }

    @GetMapping("/{userId}")
    public AdminUserService.UserDetail getDetail(@PathVariable long userId) {
        return users.getDetail(userId);
    }

    @PutMapping("/{userId}/restriction")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void restrict(
            @AuthenticationPrincipal OidcUser user, @PathVariable long userId, @Valid @RequestBody RestrictionRequest request
    ) {
        users.restrict(accounts.getCurrent(user).id(), userId, request.days(), request.reason().strip());
    }

    @DeleteMapping("/{userId}/restriction")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void release(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        users.release(accounts.getCurrent(user).id(), userId);
    }

    /** @param days null이면 관리자가 풀 때까지 */
    public record RestrictionRequest(@Min(1) @Max(365) Integer days, @NotBlank @Size(max = 200) String reason) {
    }
}
