package com.crumbly.backend.user;

import com.crumbly.backend.auth.GoogleAccountService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService users;
    private final GoogleAccountService accounts;

    public UserController(UserService users, GoogleAccountService accounts) {
        this.users = users;
        this.accounts = accounts;
    }

    @GetMapping("/me")
    public ProfileResponse getMyProfile(@AuthenticationPrincipal OidcUser user) {
        return users.getProfile(accounts.getCurrent(user).id());
    }

    @PutMapping("/me")
    public ProfileResponse updateMyProfile(
            @AuthenticationPrincipal OidcUser user, @Valid @RequestBody ProfileRequest request
    ) {
        return users.updateProfile(accounts.getCurrent(user).id(), request);
    }

    @GetMapping("/{userId}")
    public ProfileResponse getUser(@PathVariable long userId) {
        return users.getProfile(userId);
    }
}
