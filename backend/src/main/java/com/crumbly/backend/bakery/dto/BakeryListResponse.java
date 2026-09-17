package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;

import java.math.BigDecimal;

public class BakeryListResponse {

    private Long bakeryId;
    private String name;
    private String address;
    private String district;
    private String imageUrl;
    private BigDecimal latitude;
    private BigDecimal longitude;

    public BakeryListResponse(Bakery bakery) {
        this.bakeryId = bakery.getId();
        this.name = bakery.getName();
        this.address = bakery.getAddress();
        this.district = bakery.getDistrict();
        this.imageUrl = bakery.getImageUrl();
        this.latitude = bakery.getLatitude();
        this.longitude = bakery.getLongitude();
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
}