package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryMergeRepository;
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
    private final BakeryMergeRepository merges;

    public BakerySyncService(BakeryRepository bakeryRepository, BakeryMergeRepository merges) {
        this.bakeryRepository = bakeryRepository;
        this.merges = merges;
    }

    /** 한 매장을 나눠 저장한 것이 남아 있는지. 합치는 기능이 생기기 전에 받은 DB에만 있다. */
    @Transactional(readOnly = true)
    public boolean hasSplitBakeries() {
        var open = bakeryRepository.findByPublicDataIdIsNotNull().stream()
            .filter(bakery -> !bakery.isClosed()).map(Bakery::toSource).toList();
        return SplitBakeries.group(open, id -> true).size() < open.size();
    }

    /**
     * 새로 연 곳은 추가하고, 이미 있는 곳은 갱신하고, 목록에서 사라진 곳은 폐업으로 표시한다.
     * 한 매장이 여러 번 신고한 것은 하나로 합친다.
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

        int merged = 0;

        var shops = SplitBakeries.group(source.bakeries(), id -> saved.containsKey(id) && !saved.get(id).isClosed());
        for (SplitBakeries.Shop shop : shops) {
            PublicBakery bakery = shop.bakery();
            Bakery target = saved.get(bakery.publicDataId());
            boolean franchise = Franchise.matches(bakery.name());
            if (target == null) {
                target = new Bakery(bakery, franchise);
                bakeryRepository.save(target);
                added++;
            } else {
                target.update(bakery, franchise);
            }

            for (String duplicateId : shop.duplicateIds()) {
                merged++;
                // 아래에서 다시 영업 중으로 바꾸지 않게 뺀다.
                Bakery duplicate = saved.remove(duplicateId);
                if (duplicate != null && !merges.merge(duplicate.getId(), target.getId())) duplicate.close(now);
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

        return new Result(source.openIds().size(), added, closed, merged, source.openIds().size() - source.bakeries().size());
    }

    /**
     * @param open    받은 영업 중인 빵집 수
     * @param merged  다른 빵집에 합친 신고 수
     * @param skipped 이름, 주소, 좌표가 온전하지 않아 저장하지 못한 수
     */
    public record Result(int open, int added, int closed, int merged, int skipped) {
    }
}
