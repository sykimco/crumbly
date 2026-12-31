package com.crumbly.backend.common;

import jakarta.validation.ConstraintValidator;
import jakarta.validation.ConstraintValidatorContext;

public class BreadKindValidator implements ConstraintValidator<ValidBreadKind, String> {
    @Override
    public boolean isValid(String value, ConstraintValidatorContext context) {
        // 리뷰의 kind는 선택 항목이다. 필수 여부는 DTO의 @NotNull로 결정한다.
        return value == null || BreadKind.isValid(value);
    }
}