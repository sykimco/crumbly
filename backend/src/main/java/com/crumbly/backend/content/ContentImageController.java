package com.crumbly.backend.content;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.common.JpegPhoto;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.io.InputStream;

@RestController
@RequestMapping("/api/images")
public class ContentImageController {

    private final ContentImageService images;
    private final GoogleAccountService accounts;

    public ContentImageController(ContentImageService images, GoogleAccountService accounts) {
        this.images = images;
        this.accounts = accounts;
    }

    @PostMapping(consumes = MediaType.IMAGE_JPEG_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public UploadedImage add(@AuthenticationPrincipal OidcUser user, InputStream body) throws IOException {
        return new UploadedImage(images.save(accounts.getCurrent(user).id(), JpegPhoto.read(body)));
    }

    @GetMapping("/{imageId}")
    public ResponseEntity<byte[]> get(@AuthenticationPrincipal OidcUser user, @PathVariable long imageId) {
        return JpegPhoto.respond(images.get(imageId, user == null ? null : accounts.getCurrent(user).id()));
    }

    public record UploadedImage(long imageId) {
    }
}
