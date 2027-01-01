package com.crumbly.backend.route;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.entity.Transport;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class RouteServiceTest {
    private static final List<Coordinate> PATH = List.of(new Coordinate(36.3, 127.4), new Coordinate(36.4, 127.5));

    private final BakeryRepository bakeries = mock(BakeryRepository.class);
    private final TmapClient tmap = mock(TmapClient.class);
    private final MovableClock clock = new MovableClock();
    private final RouteService routes = new RouteService(bakeries, tmap, clock);

    @BeforeEach
    void setUp() {
        when(bakeries.findById(anyLong())).thenReturn(Optional.of(new Bakery(new PublicBakery(
            "id", "빵집", "대전광역시 중구 중앙로 1", "대전", "중구", null, new BigDecimal("36.3"), new BigDecimal("127.4")), false)));
        when(tmap.isConfigured()).thenReturn(true);
    }

    @Test
    void 같은_구간은_다시_묻지_않고_하루가_지나기_전에_버린다() {
        when(tmap.findWalkingPath(any(), any())).thenReturn(PATH);

        assertThat(routes.findPath(1, 2, Transport.WALK)).isEqualTo(PATH);
        clock.move(Duration.ofHours(11));
        routes.findPath(1, 2, Transport.WALK);
        verify(tmap, times(1)).findWalkingPath(any(), any());

        clock.move(Duration.ofHours(2));
        routes.findPath(1, 2, Transport.WALK);
        verify(tmap, times(2)).findWalkingPath(any(), any());
    }

    @Test
    void 실패하면_빈_길을_돌려주고_잠시_뒤에_다시_묻는다() {
        when(tmap.findDrivingPath(any(), any())).thenThrow(new IllegalStateException("429")).thenReturn(PATH);

        assertThat(routes.findPath(1, 2, Transport.CAR)).isEmpty();
        assertThat(routes.findPath(1, 2, Transport.CAR)).isEmpty();
        clock.move(Duration.ofMinutes(11));
        assertThat(routes.findPath(1, 2, Transport.CAR)).isEqualTo(PATH);
    }

    @Test
    void 대중교통이거나_키가_없으면_묻지_않는다() {
        assertThat(routes.findPath(1, 2, Transport.TRANSIT)).isEmpty();
        when(tmap.isConfigured()).thenReturn(false);
        assertThat(routes.findPath(1, 2, Transport.WALK)).isEmpty();

        verify(tmap, never()).findWalkingPath(any(), any());
    }

    @Test
    void walkingAndDrivingUseSeparateCacheEntries() {
        when(tmap.findWalkingPath(any(), any())).thenReturn(PATH);
        when(tmap.findDrivingPath(any(), any())).thenReturn(PATH);

        routes.findPath(1, 2, Transport.WALK);
        routes.findPath(1, 2, Transport.CAR);
        routes.findPath(1, 2, Transport.WALK);
        routes.findPath(1, 2, Transport.CAR);

        verify(tmap, times(1)).findWalkingPath(any(), any());
        verify(tmap, times(1)).findDrivingPath(any(), any());
    }

    private static class MovableClock extends Clock {
        private Instant now = Instant.parse("2026-12-31T00:00:00Z");

        void move(Duration duration) {
            now = now.plus(duration);
        }

        @Override
        public Instant instant() {
            return now;
        }

        @Override
        public ZoneId getZone() {
            return ZoneId.of("UTC");
        }

        @Override
        public Clock withZone(ZoneId zone) {
            return this;
        }
    }
}
