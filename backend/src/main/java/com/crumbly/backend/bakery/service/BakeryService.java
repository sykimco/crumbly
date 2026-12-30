package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.repository.BakeryRepository.ReviewSummary;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class BakeryService {

    private final BakeryRepository bakeryRepository;

    public BakeryService(BakeryRepository bakeryRepository) {
        this.bakeryRepository = bakeryRepository;
    }

    public List<BakeryListResponse> getOpenBakeries(String keyword, String district) {
        return toListResponses(bakeryRepository.findOpen(blankToNull(keyword), blankToNull(district)).stream()
                .filter(bakery -> !Franchise.matches(bakery.getName()))
                .toList());
    }

    /** 찜한 빵집을 최근에 찜한 순서로 돌려준다. 폐업한 곳도 사라지지 않게 함께 돌려준다. */
    public List<BakeryListResponse> getFavoriteBakeries(long userId) {
        return toListResponses(bakeryRepository.findFavorites(userId));
    }

    /** 이미 찜한 빵집을 다시 찜해도 결과가 같다. */
    @Transactional
    public void addFavorite(long userId, long bakeryId) {
        if (!bakeryRepository.existsById(bakeryId)) throw notFound();
        bakeryRepository.addFavorite(userId, bakeryId);
    }

    @Transactional
    public void removeFavorite(long userId, long bakeryId) {
        bakeryRepository.removeFavorite(userId, bakeryId);
    }

    /** 이미 만든 코스에서 열 수 있도록 폐업한 빵집도 돌려준다. */
    public BakeryDetailResponse getBakeryDetail(Long bakeryId) {
        return bakeryRepository.findById(bakeryId)
                .map(BakeryDetailResponse::new)
                .orElseThrow(BakeryService::notFound);
    }

    private List<BakeryListResponse> toListResponses(List<Bakery> bakeries) {
        var reviews = bakeryRepository.summarizeReviews().stream()
                .collect(Collectors.toMap(ReviewSummary::getBakeryId, Function.identity()));
        return bakeries.stream()
                .map(bakery -> new BakeryListResponse(bakery, reviews.get(bakery.getId())))
                .toList();
    }

    private static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다.");
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.strip();
    }
}
