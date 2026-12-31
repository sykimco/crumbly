package com.crumbly.backend.review;

import com.crumbly.backend.auth.GoogleAccountService;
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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bakeries/{bakeryId}/reviews")
public class ReviewController {

    private final ReviewService reviews;
    private final GoogleAccountService accounts;

    public ReviewController(ReviewService reviews, GoogleAccountService accounts) {
        this.reviews = reviews;
        this.accounts = accounts;
    }

    @GetMapping
    public List<ReviewResponse> getReviews(@AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId) {
        return reviews.getReviews(bakeryId, user == null ? null : accounts.getCurrent(user).id());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse add(
            @AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId, @Valid @RequestBody ReviewRequest request
    ) {
        return reviews.add(accounts.getWriter(user).id(), bakeryId, request);
    }

    @PutMapping("/{reviewId}")
    public ReviewResponse edit(
            @AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId, @PathVariable long reviewId,
            @Valid @RequestBody ReviewRequest request
    ) {
        return reviews.edit(accounts.getWriter(user).id(), bakeryId, reviewId, request);
    }

    @DeleteMapping("/{reviewId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId, @PathVariable long reviewId) {
        reviews.delete(accounts.getCurrent(user).id(), bakeryId, reviewId);
    }
}
