package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakeryClient;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.repository.BakerySyncHistory;
import com.crumbly.backend.common.KoreaTime;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.concurrent.atomic.AtomicBoolean;

/** 빵집 동기화를 언제 실행할지 정한다. 실패해도 서버는 저장해 둔 빵집으로 계속 동작한다. */
@Component
public class BakerySyncJob {
    private static final Logger log = LoggerFactory.getLogger(BakerySyncJob.class);

    private final PublicBakeryClient publicBakeryClient;
    private final BakerySyncService bakerySyncService;
    private final BakeryRepository bakeryRepository;
    private final BakerySyncHistory history;
    /** 예약된 시각과 관리자의 요청이 겹쳐도 한 번만 받는다. */
    private final AtomicBoolean running = new AtomicBoolean();

    public BakerySyncJob(
        PublicBakeryClient publicBakeryClient,
        BakerySyncService bakerySyncService,
        BakeryRepository bakeryRepository,
        BakerySyncHistory history
    ) {
        this.publicBakeryClient = publicBakeryClient;
        this.bakerySyncService = bakerySyncService;
        this.bakeryRepository = bakeryRepository;
        this.history = history;
    }

    /** 처음 켰거나, 대전 빵집만 받아 두었거나, 한 매장이 나뉘어 있으면 새벽까지 기다리지 않고 바로 받는다. */
    @EventListener(ApplicationReadyEvent.class)
    public void syncOnFirstStart() {
        if (!bakeryRepository.existsByPublicDataIdIsNotNullAndRegionNot("대전")
            || bakerySyncService.hasSplitBakeries()) sync();
    }

    @Scheduled(cron = "${crumbly.bakery-api.sync-cron:0 30 4 * * *}", zone = "Asia/Seoul")
    public void sync() {
        if (!isConfigured()) {
            log.warn("PUBLIC_BAKERY_API_KEY가 없어 빵집을 받지 않습니다.");
            return;
        }
        if (running.compareAndSet(false, true)) run();
    }

    /** 몇 분이 걸리므로 기다리지 않고 뒤에서 받는다. 이미 받는 중이면 새로 시작하지 않는다. */
    public void startInBackground() {
        if (running.compareAndSet(false, true)) new Thread(this::run, "bakery-sync").start();
    }

    public boolean isConfigured() {
        return publicBakeryClient.isConfigured();
    }

    public boolean isRunning() {
        return running.get();
    }

    private void run() {
        var startedAt = KoreaTime.now();
        try {
            // 외부 요청을 기다리는 동안 DB 연결을 잡지 않도록 먼저 다 받은 뒤 저장한다.
            var source = publicBakeryClient.fetchOpenBakeries();
            var counts = bakerySyncService.sync(source);
            history.recordSuccess(startedAt, counts, source.skipped());
            log.info("빵집 동기화 완료: 영업 중 {}곳, 추가 {}곳, 폐업 {}곳, 합침 {}건, 저장 못 함 {}곳",
                counts.open(), counts.added(), counts.closed(), counts.merged(), counts.skipped());
        } catch (RuntimeException exception) {
            log.error("빵집 동기화 실패: {}", exception.getMessage());
            history.recordFailure(startedAt, exception.getMessage());
        } finally {
            running.set(false);
        }
    }
}
