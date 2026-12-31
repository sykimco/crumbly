package com.crumbly.backend.moderation;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.common.JpegPhoto;
import com.crumbly.backend.common.PageResponse;
import com.crumbly.backend.content.ContentImageService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

import java.util.List;

/** 글, 코스, 댓글, 리뷰를 찾아 숨기고 되돌리는 관리 API */
@RestController
@RequestMapping("/api/admin")
public class AdminContentController {

    private final ModerationService moderation;
    private final ContentImageService images;
    private final GoogleAccountService accounts;

    public AdminContentController(ModerationService moderation, ContentImageService images, GoogleAccountService accounts) {
        this.moderation = moderation;
        this.images = images;
        this.accounts = accounts;
    }

    @GetMapping("/contents")
    public PageResponse<Content> search(
            @RequestParam(required = false) List<ContentType> types,
            @RequestParam(required = false) ContentSearch.State state,
            @RequestParam(required = false) String keyword, @RequestParam(defaultValue = "0") int page
    ) {
        return moderation.search(new ContentSearch(types, state, keyword), page);
    }

    @GetMapping("/contents/{type}/{id}")
    public ContentDetail getDetail(@PathVariable ContentType type, @PathVariable long id) {
        return moderation.getDetail(new ContentRef(type, id));
    }

    @PutMapping("/contents/{type}/{id}/hidden")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void hide(
            @AuthenticationPrincipal OidcUser user, @PathVariable ContentType type, @PathVariable long id,
            @Valid @RequestBody HideRequest request
    ) {
        moderation.hide(accounts.getCurrent(user).id(), new ContentRef(type, id), request);
    }

    @DeleteMapping("/contents/{type}/{id}/hidden")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void restore(@AuthenticationPrincipal OidcUser user, @PathVariable ContentType type, @PathVariable long id) {
        moderation.restore(accounts.getCurrent(user).id(), new ContentRef(type, id));
    }

    /** 숨긴 글의 사진도 확인할 수 있다. */
    @GetMapping("/images/{imageId}")
    public ResponseEntity<byte[]> getImage(@PathVariable long imageId) {
        return JpegPhoto.respond(images.getPublished(imageId));
    }
}
