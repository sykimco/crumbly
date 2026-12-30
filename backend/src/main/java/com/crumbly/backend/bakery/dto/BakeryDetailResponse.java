package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;

import java.math.BigDecimal;

public class BakeryDetailResponse {

    private Long bakeryId;
    private String name;
    private String imageUrl;
    private String phoneNumber;
    private String address;
    private String district;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private boolean closed;

    public BakeryDetailResponse(Bakery bakery) {
        this.bakeryId = bakery.getId();
        this.name = bakery.getName();
        this.imageUrl = bakery.getImageUrl();
        this.phoneNumber = bakery.getPhoneNumber();
        this.address = bakery.getAddress();
        this.district = bakery.getDistrict();
        this.latitude = bakery.getLatitude();
        this.longitude = bakery.getLongitude();
        this.closed = bakery.isClosed();
    }

    public Long getBakeryId() {
        return bakeryId;
    }

    public String getName() {
        return name;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getAddress() {
        return address;
    }

    public String getDistrict() {
        return district;
    }

    public BigDecimal getLatitude() {
        return latitude;
    }

    public BigDecimal getLongitude() {
        return longitude;
    }

    /** 폐업한 빵집이면 true */
    public boolean isClosed() {
        return closed;
    }
}
