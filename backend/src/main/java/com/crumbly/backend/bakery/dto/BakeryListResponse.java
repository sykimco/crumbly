package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository.AverageWait;
import com.crumbly.backend.bakery.repository.BakeryRepository.LatestTip;
import com.crumbly.backend.bakery.repository.BakeryRepository.ReviewSummary;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;

public record BakeryListResponse(
    long bakeryId,
    String name,
    String address,
    String region,
    String district,
    String imageUrl,
    BigDecimal latitude,
    BigDecimal longitude,
    /** 폐업한 빵집이면 true. 찜한 빵집 목록에만 폐업한 곳이 들어 있다. */
    boolean closed,
    /** 별점 평균. 리뷰가 없으면 null */
    BigDecimal rating,
    long reviewCount,
    /** 리뷰에서 가장 많이 먹었다고 고른 빵 종류. 없으면 null */
    String topKind,
    /** 대기시간을 적은 사람이 없으면 null */
    WaitSummary waiting,
    /** 다녀온 사람이 가장 최근에 남긴 한 줄. 없으면 null */
    TipSummary latestTip
) {
    public record TipSummary(String text, Integer waitMinutes, LocalDate visitedOn) {
    }

    public static BakeryListResponse of(
        Bakery bakery, ReviewSummary reviews, String topKind, AverageWait wait, LatestTip tip
    ) {
        return new BakeryListResponse(
            bakery.getId(), bakery.getName(), bakery.getAddress(), bakery.getRegion(), bakery.getDistrict(),
            bakery.getImageUrl(), bakery.getLatitude(), bakery.getLongitude(), bakery.isClosed(),
            reviews == null ? null : reviews.getRating().setScale(1, RoundingMode.HALF_UP),
            reviews == null ? 0 : reviews.getReviewCount(),
            topKind,
            WaitSummary.of(wait),
            tip == null ? null : new TipSummary(tip.getText(), tip.getWaitMinutes(), tip.getVisitedOn()));
    }
}
