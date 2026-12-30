package com.crumbly.backend.bakery.controller;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.service.BakeryService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** 로그인한 회원이 찜한 빵집 */
@RestController
@RequestMapping("/api/favorites/bakeries")
public class FavoriteBakeryController {

    private final BakeryService bakeryService;
    private final GoogleAccountService accounts;

    public FavoriteBakeryController(BakeryService bakeryService, GoogleAccountService accounts) {
        this.bakeryService = bakeryService;
        this.accounts = accounts;
    }

    @GetMapping
    public List<BakeryListResponse> getFavorites(@AuthenticationPrincipal OidcUser user) {
        return bakeryService.getFavoriteBakeries(accounts.getCurrent(user).id());
    }

    @PutMapping("/{bakeryId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void add(@AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId) {
        bakeryService.addFavorite(accounts.getCurrent(user).id(), bakeryId);
    }

    @DeleteMapping("/{bakeryId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@AuthenticationPrincipal OidcUser user, @PathVariable long bakeryId) {
        bakeryService.removeFavorite(accounts.getCurrent(user).id(), bakeryId);
    }
}
