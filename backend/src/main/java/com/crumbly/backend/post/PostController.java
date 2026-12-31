package com.crumbly.backend.post;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.comment.CommentSort;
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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class PostController {

    private final PostReader reader;
    private final PostService service;
    private final GoogleAccountService accounts;

    public PostController(PostReader reader, PostService service, GoogleAccountService accounts) {
        this.reader = reader;
        this.service = service;
        this.accounts = accounts;
    }

    @GetMapping("/api/posts")
    public List<PostResponse> getRecent(@AuthenticationPrincipal OidcUser user) {
        return reader.getRecent(viewerId(user));
    }

    /** 내가 팔로우하는 사람들의 글 */
    @GetMapping("/api/users/me/following-posts")
    public List<PostResponse> getFollowing(@AuthenticationPrincipal OidcUser user) {
        return reader.getFollowing(memberId(user));
    }

    @GetMapping("/api/users/{userId}/posts")
    public List<PostResponse> getPostsOf(@AuthenticationPrincipal OidcUser user, @PathVariable long userId) {
        return reader.getPostsOf(userId, viewerId(user));
    }

    @GetMapping("/api/posts/{postId}")
    public PostResponse getPost(@AuthenticationPrincipal OidcUser user, @PathVariable long postId) {
        return reader.getPost(postId, viewerId(user));
    }

    @PostMapping("/api/posts")
    @ResponseStatus(HttpStatus.CREATED)
    public PostResponse add(@AuthenticationPrincipal OidcUser user, @Valid @RequestBody PostRequest request) {
        long userId = writerId(user);
        return reader.getPost(service.add(userId, request), userId);
    }

    @PutMapping("/api/posts/{postId}")
    public PostResponse edit(
            @AuthenticationPrincipal OidcUser user, @PathVariable long postId, @Valid @RequestBody PostRequest request
    ) {
        long userId = writerId(user);
        service.edit(userId, postId, request);
        return reader.getPost(postId, userId);
    }

    @DeleteMapping("/api/posts/{postId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal OidcUser user, @PathVariable long postId) {
        service.delete(memberId(user), postId);
    }

    @PutMapping("/api/posts/{postId}/like")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void like(@AuthenticationPrincipal OidcUser user, @PathVariable long postId) {
        service.setLiked(memberId(user), postId, true);
    }

    @DeleteMapping("/api/posts/{postId}/like")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void unlike(@AuthenticationPrincipal OidcUser user, @PathVariable long postId) {
        service.setLiked(memberId(user), postId, false);
    }

    @GetMapping("/api/posts/{postId}/comments")
    public List<PostCommentResponse> getComments(@AuthenticationPrincipal OidcUser user, @PathVariable long postId,
                                                  @RequestParam(defaultValue = "RECENT") CommentSort sort) {
        return service.getComments(postId, viewerId(user), sort);
    }

    @PostMapping("/api/posts/{postId}/comments")
    @ResponseStatus(HttpStatus.CREATED)
    public PostCommentResponse addComment(
            @AuthenticationPrincipal OidcUser user, @PathVariable long postId, @Valid @RequestBody PostCommentRequest request
    ) {
        return service.addComment(writerId(user), postId, request.text());
    }

    @PutMapping("/api/posts/{postId}/comments/{commentId}")
    public PostCommentResponse editComment(
            @AuthenticationPrincipal OidcUser user, @PathVariable long postId, @PathVariable long commentId,
            @Valid @RequestBody PostCommentRequest request
    ) {
        return service.editComment(writerId(user), postId, commentId, request.text());
    }

    @DeleteMapping("/api/posts/{postId}/comments/{commentId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteComment(
            @AuthenticationPrincipal OidcUser user, @PathVariable long postId, @PathVariable long commentId
    ) {
        service.deleteComment(memberId(user), postId, commentId);
    }

    @PutMapping("/api/posts/{postId}/comments/{commentId}/like")
    public PostCommentResponse likeComment(@AuthenticationPrincipal OidcUser user, @PathVariable long postId,
                                           @PathVariable long commentId) {
        return service.setCommentLiked(memberId(user), postId, commentId, true);
    }

    @DeleteMapping("/api/posts/{postId}/comments/{commentId}/like")
    public PostCommentResponse unlikeComment(@AuthenticationPrincipal OidcUser user, @PathVariable long postId,
                                             @PathVariable long commentId) {
        return service.setCommentLiked(memberId(user), postId, commentId, false);
    }

    private long memberId(OidcUser user) {
        return accounts.getCurrent(user).id();
    }

    private long writerId(OidcUser user) {
        return accounts.getWriter(user).id();
    }

    /** 로그인하지 않은 사람도 볼 수 있는 화면에서 쓴다. */
    private Long viewerId(OidcUser user) {
        return user == null ? null : memberId(user);
    }
}
