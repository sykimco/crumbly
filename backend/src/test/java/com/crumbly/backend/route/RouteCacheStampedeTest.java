package com.crumbly.backend.route;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.entity.Transport;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class RouteCacheStampedeTest {
    private static final List<Coordinate> PATH = List.of(new Coordinate(36.3, 127.4), new Coordinate(36.4, 127.5));

    @Test
    void concurrentColdAndExpiredRequestsLoadEachLegOnce() throws Exception {
        for (int concurrency : List.of(10, 50, 100)) {
            for (int round = 0; round < 10; round++) {
                var fixture = new Fixture(false);
                var responses = requestTogether(fixture.routes, concurrency, 1, 2, Transport.WALK);
                assertThat(responses).allSatisfy(path -> assertThat(path).isEqualTo(PATH));
                System.out.printf("cold concurrency=%d round=%d requests=%d tmap=%d%n", concurrency, round + 1, concurrency, fixture.calls.get());
                assertThat(fixture.calls.get()).isEqualTo(1);
            }
        }
        var expired = new Fixture(false);
        assertThat(expired.routes.findPath(1, 2, Transport.WALK)).isEqualTo(PATH);
        expired.clock.move(Duration.ofHours(12));
        var responses = requestTogether(expired.routes, 50, 1, 2, Transport.WALK);
        assertThat(responses).allSatisfy(path -> assertThat(path).isEqualTo(PATH));
        System.out.printf("expired requests=50 tmap=%d%n", expired.calls.get() - 1);
        assertThat(expired.calls.get()).isEqualTo(2);
    }

    @Test
    void warmCacheAndDifferentLegsRemainIndependentAndFailuresAreCached() throws Exception {
        var warm = new Fixture(false);
        assertThat(warm.routes.findPath(1, 2, Transport.WALK)).isEqualTo(PATH);
        assertThat(requestTogether(warm.routes, 50, 1, 2, Transport.WALK))
            .allSatisfy(path -> assertThat(path).isEqualTo(PATH));
        System.out.printf("warm requests=50 tmap=%d%n", warm.calls.get() - 1);
        assertThat(warm.calls.get()).isEqualTo(1);

        var distinct = new Fixture(false);
        var start = System.nanoTime();
        requestDistinctTogether(distinct.routes, 10);
        System.out.printf("distinct requests=10 tmap=%d elapsed_ms=%d%n", distinct.calls.get(), TimeUnit.NANOSECONDS.toMillis(System.nanoTime() - start));
        assertThat(distinct.calls.get()).isEqualTo(10);
        assertThat(distinct.maxActive.get()).isGreaterThan(1);

        var failure = new Fixture(true);
        assertThat(requestTogether(failure.routes, 10, 1, 2, Transport.WALK))
            .allSatisfy(path -> assertThat(path).isEmpty());
        System.out.printf("failure requests=10 tmap=%d%n", failure.calls.get());
        assertThat(failure.calls.get()).isEqualTo(1);
    }

    private static List<List<Coordinate>> requestTogether(RouteService routes, int concurrency, long from, long to, Transport transport) throws Exception {
        var tasks = new ArrayList<Callable<List<Coordinate>>>();
        for (int i = 0; i < concurrency; i++) tasks.add(() -> routes.findPath(from, to, transport));
        return executeTogether(tasks);
    }

    private static void requestDistinctTogether(RouteService routes, int concurrency) throws Exception {
        var tasks = new ArrayList<Callable<List<Coordinate>>>();
        for (int i = 0; i < concurrency; i++) {
            long from = i + 1;
            tasks.add(() -> routes.findPath(from, from + 1, Transport.WALK));
        }
        assertThat(executeTogether(tasks)).allSatisfy(path -> assertThat(path).isEqualTo(PATH));
    }

    private static List<List<Coordinate>> executeTogether(List<Callable<List<Coordinate>>> tasks) throws Exception {
        var ready = new CountDownLatch(tasks.size());
        var start = new CountDownLatch(1);
        var pool = Executors.newFixedThreadPool(tasks.size());
        try {
            var futures = new ArrayList<java.util.concurrent.Future<List<Coordinate>>>();
            for (var task : tasks) futures.add(pool.submit(() -> {
                ready.countDown();
                if (!start.await(10, TimeUnit.SECONDS)) throw new IllegalStateException("start barrier timed out");
                return task.call();
            }));
            assertThat(ready.await(10, TimeUnit.SECONDS)).isTrue();
            start.countDown();
            var results = new ArrayList<List<Coordinate>>();
            for (var future : futures) results.add(future.get(20, TimeUnit.SECONDS));
            return results;
        } finally {
            start.countDown();
            pool.shutdownNow();
        }
    }

    private static class Fixture {
        final AtomicInteger calls = new AtomicInteger();
        final AtomicInteger active = new AtomicInteger();
        final AtomicInteger maxActive = new AtomicInteger();
        final MovableClock clock = new MovableClock();
        final RouteService routes;

        Fixture(boolean fails) {
            var bakeries = mock(BakeryRepository.class);
            var tmap = mock(TmapClient.class);
            when(bakeries.findById(anyLong())).thenReturn(Optional.of(new Bakery(new PublicBakery(
                "id", "bakery", "대전광역시 중구 중앙로 1", "대전", "중구", null,
                new BigDecimal("36.3"), new BigDecimal("127.4")), false)));
            when(tmap.isConfigured()).thenReturn(true);
            when(tmap.findWalkingPath(any(), any())).thenAnswer(invocation -> {
                calls.incrementAndGet();
                int concurrent = active.incrementAndGet();
                maxActive.accumulateAndGet(concurrent, Math::max);
                try {
                    Thread.sleep(200);
                    if (fails) throw new IllegalStateException("429");
                    return PATH;
                } finally {
                    active.decrementAndGet();
                }
            });
            routes = new RouteService(bakeries, tmap, clock);
        }
    }

    private static class MovableClock extends Clock {
        private volatile Instant now = Instant.parse("2026-12-31T00:00:00Z");

        void move(Duration duration) { now = now.plus(duration); }

        @Override public Instant instant() { return now; }
        @Override public ZoneId getZone() { return ZoneId.of("UTC"); }
        @Override public Clock withZone(ZoneId zone) { return this; }
    }
}
