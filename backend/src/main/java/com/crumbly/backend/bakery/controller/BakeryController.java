package com.crumbly.backend.bakery.controller;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.dto.BakerySearch;
import com.crumbly.backend.bakery.service.BakeryService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bakeries")
public class BakeryController {

    private final BakeryService bakeryService;

    public BakeryController(BakeryService bakeryService) {
        this.bakeryService = bakeryService;
    }

    /** region 없이 부르면 전국에서 리뷰나 한 줄이 있는 곳만, keyword를 주면 이름이 맞는 곳을 찾는다. */
    @GetMapping
    public List<BakeryListResponse> getBakeries(
            @RequestParam(required = false) String region,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String kind,
            @RequestParam(defaultValue = "false") boolean noWait
    ) {
        return bakeryService.search(new BakerySearch(region, keyword, kind, noWait));
    }

    /** 시·도마다 빵집이 몇 곳인지. 빵집이 없는 시·도는 넣지 않는다. */
    @GetMapping("/regions")
    public Map<String, Long> getRegionCounts() {
        return bakeryService.countByRegion();
    }

    @GetMapping("/{bakeryId}/nearby")
    public List<BakeryListResponse> getNearby(@PathVariable long bakeryId) {
        return bakeryService.getNearby(bakeryId);
    }

    @GetMapping("/{bakeryId}")
    public BakeryDetailResponse getBakeryDetail(
            @PathVariable Long bakeryId
    ) {
        return bakeryService.getBakeryDetail(bakeryId);
    }
}
