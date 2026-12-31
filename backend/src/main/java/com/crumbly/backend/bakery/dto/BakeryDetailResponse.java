package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository.AverageWait;

import java.math.BigDecimal;

public class BakeryDetailResponse {

    private Long bakeryId;
    private String name;
    private String imageUrl;
    private String phoneNumber;
    private String address;
    private String region;
    private String district;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private boolean closed;
    private WaitSummary waiting;

    public BakeryDetailResponse(Bakery bakery, AverageWait wait) {
        this.bakeryId = bakery.getId();
        this.name = bakery.getName();
        this.imageUrl = bakery.getImageUrl();
        this.phoneNumber = bakery.getPhoneNumber();
        this.address = bakery.getAddress();
        this.region = bakery.getRegion();
        this.district = bakery.getDistrict();
        this.latitude = bakery.getLatitude();
        this.longitude = bakery.getLongitude();
        this.closed = bakery.isClosed();
        this.waiting = WaitSummary.of(wait);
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

    public String getRegion() {
        return region;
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

    /** 대기시간을 적은 사람이 없으면 null */
    public WaitSummary getWaiting() {
        return waiting;
    }

    /** 폐업한 빵집이면 true */
    public boolean isClosed() {
        return closed;
    }
}
