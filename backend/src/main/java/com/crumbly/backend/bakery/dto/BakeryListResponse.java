package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository.ReviewSummary;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class BakeryListResponse {

    private Long bakeryId;
    private String name;
    private String address;
    private String district;
    private String imageUrl;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private boolean closed;
    private BigDecimal rating;
    private long reviewCount;

    public BakeryListResponse(Bakery bakery, ReviewSummary reviews) {
        this.bakeryId = bakery.getId();
        this.name = bakery.getName();
        this.address = bakery.getAddress();
        this.district = bakery.getDistrict();
        this.imageUrl = bakery.getImageUrl();
        this.latitude = bakery.getLatitude();
        this.longitude = bakery.getLongitude();
        this.closed = bakery.isClosed();
        if (reviews != null) {
            this.rating = reviews.getRating().setScale(1, RoundingMode.HALF_UP);
            this.reviewCount = reviews.getReviewCount();
        }
    }

    public Long getBakeryId() {
        return bakeryId;
    }

    public String getName() {
        return name;
    }

    public String getAddress() {
        return address;
    }

    public String getDistrict() {
        return district;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public BigDecimal getLatitude() {
        return latitude;
    }

    public BigDecimal getLongitude() {
        return longitude;
    }

    /** 폐업한 빵집이면 true. 찜한 빵집 목록에만 폐업한 곳이 들어 있다. */
    public boolean isClosed() {
        return closed;
    }

    /** 별점 평균. 리뷰가 없으면 null */
    public BigDecimal getRating() {
        return rating;
    }

    public long getReviewCount() {
        return reviewCount;
    }
}
