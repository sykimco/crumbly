package com.crumbly.backend.course.controller;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.comment.CommentSort;
import com.crumbly.backend.course.dto.CommentRequest;
import com.crumbly.backend.course.dto.CommentResponse;
import com.crumbly.backend.course.service.CommentService;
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

import java.util.List;

@RestController
@RequestMapping("/api/courses/{courseId}/comments")
public class CommentController {

    private final CommentService comments;
    private final GoogleAccountService accounts;

    public CommentController(CommentService comments, GoogleAccountService accounts) {
        this.comments = comments;
        this.accounts = accounts;
    }

    @GetMapping
    public List<CommentResponse> getComments(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId,
                                              @RequestParam(defaultValue = "RECENT") CommentSort sort) {
        return comments.getComments(courseId, user == null ? null : memberId(user), sort);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CommentResponse add(
            @AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @Valid @RequestBody CommentRequest request
    ) {
        return comments.add(accounts.getWriter(user).id(), courseId, request.text());
    }

    @PutMapping("/{commentId}")
    public CommentResponse edit(
            @AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @PathVariable long commentId,
            @Valid @RequestBody CommentRequest request
    ) {
        return comments.edit(accounts.getWriter(user).id(), courseId, commentId, request.text());
    }

    @DeleteMapping("/{commentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @PathVariable long commentId) {
        comments.delete(memberId(user), courseId, commentId);
    }

    @PutMapping("/{commentId}/like")
    public CommentResponse like(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @PathVariable long commentId) {
        return comments.setLiked(memberId(user), courseId, commentId, true);
    }

    @DeleteMapping("/{commentId}/like")
    public CommentResponse unlike(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @PathVariable long commentId) {
        return comments.setLiked(memberId(user), courseId, commentId, false);
    }

    private long memberId(OidcUser user) {
        return accounts.getCurrent(user).id();
    }
}
