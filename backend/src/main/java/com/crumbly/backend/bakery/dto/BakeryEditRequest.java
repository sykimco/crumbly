package com.crumbly.backend.bakery.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/**
 * 관리자가 적은 빵집 정보. 좌표는 우리나라를 넉넉하게 감싸는 범위만 받는다.
 *
 * @param phoneNumber 없으면 빈 문자열
 */
public record BakeryEditRequest(
    @NotBlank @Size(max = 100) String name,
    @NotBlank @Size(max = 255) String address,
    @NotNull @Size(max = 30) String phoneNumber,
    @NotNull @DecimalMin("33") @DecimalMax("38.7") BigDecimal latitude,
    @NotNull @DecimalMin("124.5") @DecimalMax("132") BigDecimal longitude,
    boolean closed
) {
}
