package com.crumbly.backend.bakery.controller;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.service.BakeryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/bakeries")
public class BakeryController {

    private final BakeryService bakeryService;

    public BakeryController(BakeryService bakeryService) {
        this.bakeryService = bakeryService;
    }

    @GetMapping
    public List<BakeryListResponse> getBakeries(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String district
    ) {
        return bakeryService.getOpenBakeries(keyword, district);
    }

    @GetMapping("/{bakeryId}")
    public BakeryDetailResponse getBakeryDetail(
            @PathVariable Long bakeryId
    ) {
        return bakeryService.getBakeryDetail(bakeryId);
    }
}
