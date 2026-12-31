package com.crumbly.backend.user;

import com.crumbly.backend.auth.GoogleAccountService;
import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService users;
    private final FollowService follows;
    private final GoogleAccountService accounts;

    public UserController(UserService users, FollowService follows, GoogleAccountService accounts) {
        this.users = users;
        this.follows = follows;
        this.accounts = accounts;
    }

    @GetMapping("/me")
    public ProfileResponse getMyProfile(@AuthenticationPrincipal OidcUser user) {
        long userId = memberId(user);
        return users.getProfile(userId, userId);
    }

    @PutMapping("/me")
    public ProfileResponse updateMyProfile(
            @AuthenticationPrincipal OidcUser user, @Valid @RequestBody ProfileRequest request
    ) {
        return users.updateProfile(memberId(user), request);
    }

    @GetMapping("/me/followers")
    public List<PersonResponse> getFollowers(@AuthenticationPrincipal OidcUser user) {
        return follows.getFollowers(memberId(user));
    }

    @GetMapping("/me/followings")
    public List<PersonResponse> getFollowings(@AuthenticationPrincipal OidcUser user) {
        return follows.getFollowings(memberId(user));
    }

    @GetMapping("/{userId}")
    public ProfileResponse getUser(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        return users.getProfile(userId, user == null ? null : memberId(user));
    }

    @PutMapping("/{userId}/follow")
    public ProfileResponse follow(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        return follows.follow(memberId(user), userId);
    }

    @DeleteMapping("/{userId}/follow")
    public ProfileResponse unfollow(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        return follows.unfollow(memberId(user), userId);
    }

    private long memberId(OidcUser user) {
        return accounts.getCurrent(user).id();
    }
}
