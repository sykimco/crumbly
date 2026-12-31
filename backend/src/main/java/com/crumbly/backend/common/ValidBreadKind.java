package com.crumbly.backend.common;

import jakarta.validation.Constraint;
import jakarta.validation.Payload;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

@Target({
    ElementType.FIELD,
    ElementType.PARAMETER,
    ElementType.RECORD_COMPONENT,
    ElementType.TYPE_USE
})
@Retention(RetentionPolicy.RUNTIME)
@Constraint(validatedBy = BreadKindValidator.class)
public @interface ValidBreadKind {
    String message() default "올바른 빵 종류를 선택해주세요.";

    Class<?>[] groups() default {};

    Class<? extends Payload>[] payload() default {};
}