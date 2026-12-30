package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.function.Function;
import java.util.stream.Collectors;

/** 공공데이터의 영업 중인 빵집 목록과 우리 DB를 맞춘다. */
@Service
public class BakerySyncService {

    private final BakeryRepository bakeryRepository;

    public BakerySyncService(BakeryRepository bakeryRepository) {
        this.bakeryRepository = bakeryRepository;
    }

    /**
     * 새로 연 곳은 추가하고, 이미 있는 곳은 갱신하고, 목록에서 사라진 곳은 폐업으로 표시한다.
     * 코스와 리뷰가 빵집을 참조하므로 폐업한 곳도 지우지 않는다. 예시 빵집은 건드리지 않는다.
     */
    @Transactional
    public Result sync(PublicBakeryList source) {
        if (source.openIds().isEmpty()) {
            throw new IllegalStateException("받은 빵집이 없어 저장하지 않았습니다.");
        }

        var saved = bakeryRepository.findByPublicDataIdIsNotNull().stream()
            .collect(Collectors.toMap(Bakery::getPublicDataId, Function.identity()));
        var now = LocalDateTime.now();
        int added = 0;
        int closed = 0;

        for (PublicBakery bakery : source.bakeries()) {
            Bakery existing = saved.get(bakery.publicDataId());
            if (existing == null) {
                bakeryRepository.save(new Bakery(bakery));
                added++;
            } else {
                existing.update(bakery);
            }
        }

        for (Bakery bakery : saved.values()) {
            if (source.openIds().contains(bakery.getPublicDataId())) {
                bakery.reopen();
            } else if (!bakery.isClosed()) {
                bakery.close(now);
                closed++;
            }
        }

        return new Result(source.openIds().size(), added, closed, source.openIds().size() - source.bakeries().size());
    }

    /**
     * @param open    받은 영업 중인 빵집 수
     * @param skipped 이름, 주소, 좌표가 온전하지 않아 저장하지 못한 수
     */
    public record Result(int open, int added, int closed, int skipped) {
    }
}
