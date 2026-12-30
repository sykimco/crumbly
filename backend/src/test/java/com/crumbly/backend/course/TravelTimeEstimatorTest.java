package com.crumbly.backend.course;

import com.crumbly.backend.course.entity.Transport;
import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;

class TravelTimeEstimatorTest {

    @Test
    void 두_좌표의_직선거리를_구한다() {
        // 크럼블 베이커리 → 오늘의 빵
        assertThat(TravelTimeEstimator.straightKm(36.3271, 127.4275, 36.332, 127.44)).isCloseTo(1.245, within(0.01));
        assertThat(TravelTimeEstimator.straightKm(36.3271, 127.4275, 36.3271, 127.4275)).isZero();
    }

    @Test
    void 이동수단마다_속력과_추가_시간이_다르다() {
        // 직선 2km → 길로 3km
        assertThat(TravelTimeEstimator.minutes(2, Transport.WALK)).isEqualTo(45);
        assertThat(TravelTimeEstimator.minutes(2, Transport.TRANSIT)).isEqualTo(23);
        assertThat(TravelTimeEstimator.minutes(2, Transport.CAR)).isEqualTo(15);
    }

    @Test
    void 가까운_곳은_대중교통도_걷는_시간을_쓴다() {
        assertThat(TravelTimeEstimator.minutes(0.5, Transport.TRANSIT))
            .isEqualTo(TravelTimeEstimator.minutes(0.5, Transport.WALK))
            .isEqualTo(12);
    }

    @Test
    void 총_소요시간에_빵집마다_머무는_시간을_더한다() {
        assertThat(TravelTimeEstimator.totalMinutes(25, 2)).isEqualTo(65);
        assertThat(TravelTimeEstimator.totalMinutes(0, 1)).isEqualTo(20);
    }
}
