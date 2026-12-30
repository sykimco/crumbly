package com.crumbly.backend.bakery.client;

import java.math.BigDecimal;

/**
 * 공공데이터에서 받은 영업 중인 빵집.
 *
 * @param phoneNumber 없으면 null
 */
public record PublicBakery(
    String publicDataId,
    String name,
    String address,
    String district,
    String phoneNumber,
    BigDecimal latitude,
    BigDecimal longitude
) {
}
