package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.repository.BakeryRepository.AverageWait;

import java.math.RoundingMode;

/** 평균 대기시간(분)과 그 평균을 낸 기록 수 */
public record WaitSummary(int averageMinutes, long recordCount) {

    /** 기록이 없으면 null */
    static WaitSummary of(AverageWait wait) {
        if (wait == null) return null;
        return new WaitSummary(wait.getMinutes().setScale(0, RoundingMode.HALF_UP).intValue(), wait.getRecordCount());
    }
}
