package com.crumbly.backend.user;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.common.JpegPhoto;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;
import java.io.InputStream;

@RestController
@RequestMapping("/api/users")
public class UserPhotoController {

    private final UserPhotoService photos;
    private final GoogleAccountService accounts;

    public UserPhotoController(UserPhotoService photos, GoogleAccountService accounts) {
        this.photos = photos;
        this.accounts = accounts;
    }

    @GetMapping("/{userId}/photo")
    public ResponseEntity<byte[]> get(@PathVariable long userId) {
        return JpegPhoto.respond(photos.get(userId));
    }

    @PutMapping(path = "/me/photo", consumes = MediaType.IMAGE_JPEG_VALUE)
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void save(@AuthenticationPrincipal OidcUser user, InputStream body) throws IOException {
        photos.save(accounts.getCurrent(user).id(), JpegPhoto.read(body));
    }

    @DeleteMapping("/me/photo")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@AuthenticationPrincipal OidcUser user) {
        photos.remove(accounts.getCurrent(user).id());
    }
}
