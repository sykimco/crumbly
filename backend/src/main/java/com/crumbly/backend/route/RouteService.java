package com.crumbly.backend.route;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.entity.Transport;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * 두 빵집 사이의 길. TMAP 약관에 따라 24시간 넘게 쓸 수 없어서 DB에 저장하지 않고 잠시만 기억한다.
 * 길을 찾지 못하면 빈 목록을 돌려주고, 화면은 직선으로 잇는다.
 */
@Service
public class RouteService {
    private static final Logger log = LoggerFactory.getLogger(RouteService.class);
    private static final Duration KEEP = Duration.ofHours(12);
    /** 한도를 넘었거나 TMAP이 멈췄을 때, 볼 때마다 다시 묻지 않도록 쉬는 시간 */
    private static final Duration RETRY_AFTER = Duration.ofMinutes(10);

    private final BakeryRepository bakeries;
    private final TmapClient tmap;
    private final Clock clock;
    private final Map<Leg, Cached> cache = new ConcurrentHashMap<>();

    @Autowired
    public RouteService(BakeryRepository bakeries, TmapClient tmap) {
        this(bakeries, tmap, Clock.systemUTC());
    }

    RouteService(BakeryRepository bakeries, TmapClient tmap, Clock clock) {
        this.bakeries = bakeries;
        this.tmap = tmap;
        this.clock = clock;
    }

    public List<Coordinate> findPath(long fromId, long toId, Transport transport) {
        // 대중교통은 무료 한도가 하루 10건이라 길을 받지 않는다.
        if (transport == Transport.TRANSIT || !tmap.isConfigured()) return List.of();

        var leg = new Leg(fromId, toId, transport);
        var cached = cache.get(leg);
        if (cached != null && clock.instant().isBefore(cached.expiresAt())) return cached.path();

        var from = Coordinate.of(findBakery(fromId));
        var to = Coordinate.of(findBakery(toId));
        var path = requestPath(from, to, transport);
        cache.put(leg, new Cached(path, clock.instant().plus(path.isEmpty() ? RETRY_AFTER : KEEP)));
        return path;
    }

    @Scheduled(fixedDelay = 60 * 60 * 1000)
    void forgetExpired() {
        cache.values().removeIf(cached -> !clock.instant().isBefore(cached.expiresAt()));
    }

    private List<Coordinate> requestPath(Coordinate from, Coordinate to, Transport transport) {
        try {
            return transport == Transport.WALK ? tmap.findWalkingPath(from, to) : tmap.findDrivingPath(from, to);
        } catch (IllegalStateException exception) {
            log.warn("길을 찾지 못해 직선으로 보여줍니다. {}", exception.getMessage());
            return List.of();
        }
    }

    private Bakery findBakery(long bakeryId) {
        return bakeries.findById(bakeryId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다."));
    }

    private record Leg(long fromId, long toId, Transport transport) {
    }

    private record Cached(List<Coordinate> path, Instant expiresAt) {
    }
}
