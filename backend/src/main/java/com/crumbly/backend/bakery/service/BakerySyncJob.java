package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakeryClient;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/** 빵집 동기화를 언제 실행할지 정한다. 실패해도 서버는 저장해 둔 빵집으로 계속 동작한다. */
@Component
public class BakerySyncJob {
    private static final Logger log = LoggerFactory.getLogger(BakerySyncJob.class);

    private final PublicBakeryClient publicBakeryClient;
    private final BakerySyncService bakerySyncService;
    private final BakeryRepository bakeryRepository;

    public BakerySyncJob(
        PublicBakeryClient publicBakeryClient,
        BakerySyncService bakerySyncService,
        BakeryRepository bakeryRepository
    ) {
        this.publicBakeryClient = publicBakeryClient;
        this.bakerySyncService = bakerySyncService;
        this.bakeryRepository = bakeryRepository;
    }

    /** 처음 켰거나, 대전 빵집만 받아 두었거나, 한 매장이 나뉘어 있으면 새벽까지 기다리지 않고 바로 받는다. */
    @EventListener(ApplicationReadyEvent.class)
    public void syncOnFirstStart() {
        if (!bakeryRepository.existsByPublicDataIdIsNotNullAndRegionNot("대전")
            || bakerySyncService.hasSplitBakeries()) sync();
    }

    @Scheduled(cron = "${crumbly.bakery-api.sync-cron:0 30 4 * * *}", zone = "Asia/Seoul")
    public void sync() {
        if (!publicBakeryClient.isConfigured()) {
            log.warn("PUBLIC_BAKERY_API_KEY가 없어 빵집을 받지 않습니다.");
            return;
        }

        try {
            // 외부 요청을 기다리는 동안 DB 연결을 잡지 않도록 먼저 다 받은 뒤 저장한다.
            var result = bakerySyncService.sync(publicBakeryClient.fetchOpenBakeries());
            log.info("빵집 동기화 완료: 영업 중 {}곳, 추가 {}곳, 폐업 {}곳, 합침 {}건, 저장 못 함 {}곳",
                result.open(), result.added(), result.closed(), result.merged(), result.skipped());
        } catch (RuntimeException exception) {
            log.error("빵집 동기화 실패: {}", exception.getMessage());
        }
    }
}
