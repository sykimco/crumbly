package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;

public class BakeryDetailResponse {

    private Long bakeryId;
    private String name;
    private String imageUrl;
    private String phoneNumber;
    private String address;

    public BakeryDetailResponse(Bakery bakery) {
        this.bakeryId = bakery.getId();
        this.name = bakery.getName();
        this.imageUrl = bakery.getImageUrl();
        this.phoneNumber = bakery.getPhoneNumber();
        this.address = bakery.getAddress();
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
}