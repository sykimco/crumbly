package com.crumbly.backend.bakery.client;

import java.math.BigDecimal;

/**
 * 공공데이터에서 받은 영업 중인 빵집.
 *
 * @param region      시·도. 예: 대전
 * @param district    시·군·구. 없으면 빈 문자열
 * @param phoneNumber 없으면 null
 */
public record PublicBakery(
    String publicDataId,
    String name,
    String address,
    String region,
    String district,
    String phoneNumber,
    BigDecimal latitude,
    BigDecimal longitude
) {
    public PublicBakery withName(String newName) {
        return new PublicBakery(publicDataId, newName, address, region, district, phoneNumber, latitude, longitude);
    }
}
