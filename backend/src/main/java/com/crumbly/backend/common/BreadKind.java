package com.crumbly.backend.common;

import java.util.Arrays;
import java.util.Set;
import java.util.stream.Collectors;

public enum BreadKind {
    SOFT_BREAD("soft_bread"),
    ARTISAN_BREAD("artisan_bread"),
    PASTRY("pastry"),
    SAVORY_BREAD("savory_bread"),
    BAKED_TREATS("baked_treats"),
    CAKES_DESSERTS("cakes_desserts");

    private static final Set<String> CODES = Arrays.stream(values())
        .map(BreadKind::code)
        .collect(Collectors.toUnmodifiableSet());

    private final String code;

    BreadKind(String code) {
        this.code = code;
    }

    public String code() {
        return code;
    }

    public static boolean isValid(String code) {
        return code != null && CODES.contains(code);
    }
}