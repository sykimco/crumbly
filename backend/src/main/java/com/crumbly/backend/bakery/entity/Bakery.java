package com.crumbly.backend.bakery.entity;

import com.crumbly.backend.bakery.client.PublicBakery;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "bakery")
public class Bakery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 공공데이터 관리번호. 예시 빵집처럼 직접 넣은 곳은 null이다. */
    @Column(name = "public_data_id", unique = true, length = 50)
    private String publicDataId;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 255)
    private String address;

    /** 시·도. 예: 대전 */
    @Column(nullable = false, length = 10)
    private String region;

    /** 시·군·구. 세종처럼 나누지 않는 곳은 빈 문자열 */
    @Column(nullable = false, length = 20)
    private String district;

    /** 목록과 지도에서 빼는 프랜차이즈. 이미 만든 코스에서는 열 수 있다. */
    @Column(name = "is_franchise", nullable = false)
    private boolean franchise;

    @Column(name = "phone_number", length = 30)
    private String phoneNumber;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "stamp_image_url", length = 500)
    private String stampImageUrl;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(nullable = false, precision = 10, scale = 7)
    private BigDecimal longitude;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** 폐업을 확인한 시각. 영업 중이면 null이다. */
    @Column(name = "closed_at")
    private LocalDateTime closedAt;

    // 두 시각은 DB가 채운다.
    @Column(name = "created_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false, insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    protected Bakery() {
    }

    public Bakery(PublicBakery source, boolean franchise) {
        this.publicDataId = source.publicDataId();
        update(source, franchise);
    }

    public void update(PublicBakery source, boolean franchise) {
        this.name = source.name();
        this.address = source.address();
        this.region = source.region();
        this.district = source.district();
        this.franchise = franchise;
        this.phoneNumber = source.phoneNumber();
        this.latitude = source.latitude();
        this.longitude = source.longitude();
    }

    public PublicBakery toSource() {
        return new PublicBakery(publicDataId, name, address, region, district, phoneNumber, latitude, longitude);
    }

    /** 이미 폐업한 곳이면 처음 확인한 시각을 그대로 둔다. */
    public void close(LocalDateTime now) {
        if (closedAt == null) closedAt = now;
    }

    public void reopen() {
        closedAt = null;
    }

    public boolean isClosed() {
        return closedAt != null;
    }

    public String getPublicDataId() {
        return publicDataId;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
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

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public String getStampImageUrl() {
        return stampImageUrl;
    }

    public BigDecimal getLatitude() {
        return latitude;
    }

    public BigDecimal getLongitude() {
        return longitude;
    }

    public String getDescription() {
        return description;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
