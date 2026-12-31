package com.crumbly.backend.common;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;

/** 서버가 어느 시간대에서 돌아도 한국 시각으로 기록한다. */
public final class KoreaTime {

    private static final ZoneId ZONE = ZoneId.of("Asia/Seoul");

    private KoreaTime() {
    }

    public static LocalDateTime now() {
        return LocalDateTime.now(ZONE).withNano(0);
    }

    public static LocalDate today() {
        return LocalDate.now(ZONE);
    }
}
