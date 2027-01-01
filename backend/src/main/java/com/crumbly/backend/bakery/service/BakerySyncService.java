package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryCorrections;
import com.crumbly.backend.bakery.repository.BakeryCorrections.Correction;
import com.crumbly.backend.bakery.repository.BakeryMergeRepository;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.repository.BakerySyncHistory.Counts;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** 공공데이터의 영업 중인 빵집 목록과 우리 DB를 맞춘다. */
@Service
public class BakerySyncService {

    private final BakeryRepository bakeryRepository;
    private final BakeryMergeRepository merges;
    private final BakeryCorrections corrections;

    public BakerySyncService(
        BakeryRepository bakeryRepository, BakeryMergeRepository merges, BakeryCorrections corrections
    ) {
        this.bakeryRepository = bakeryRepository;
        this.merges = merges;
        this.corrections = corrections;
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
     * 한 매장이 여러 번 신고한 것은 하나로 합치고, 합친 관리번호를 기억해 대표 신고만 폐업해도 같은 빵집으로 본다.
     * 관리자가 고친 값과 합친 결과는 덮어쓰지 않는다.
     * 코스와 리뷰가 빵집을 참조하므로 폐업한 곳도 지우지 않는다. 예시 빵집은 건드리지 않는다.
     */
    @Transactional
    public Counts sync(PublicBakeryList source) {
        if (source.openIds().isEmpty()) {
            throw new IllegalStateException("받은 빵집이 없어 저장하지 않았습니다.");
        }

        var saved = bakeryRepository.findByPublicDataIdIsNotNull().stream()
            .collect(Collectors.toMap(Bakery::getPublicDataId, Function.identity()));
        var now = LocalDateTime.now();
        var corrected = corrections.findAll();
        var aliases = corrections.findAliases();
        var openIds = followAliases(source.openIds(), aliases);
        int added = 0;
        int closed = 0;
        int merged = 0;

        Predicate<String> isShown = id -> saved.containsKey(id) && !saved.get(id).isClosed() && !aliases.containsKey(id);
        for (SplitBakeries.Shop shop : SplitBakeries.group(source.bakeries(), isShown)) {
            String mainId = shop.bakery().publicDataId();
            Bakery known = isShown.test(mainId) ? null : findMergedInto(shop, aliases, saved);
            if (known != null) {
                // 대표 신고가 사라졌거나 관리자가 합친 곳이다. 남긴 빵집의 정보는 바꾸지 않는다.
                mergeNew(Stream.concat(Stream.of(mainId), shop.duplicateIds().stream()).toList(), known, aliases, saved, now);
                merged += shop.duplicateIds().size();
                continue;
            }

            Bakery target = saved.get(mainId);
            var correction = target == null ? null : corrected.get(target.getId());
            PublicBakery bakery = correction == null ? shop.bakery() : correction.applyTo(shop.bakery());
            boolean franchise = Franchise.matches(bakery.name());
            if (target == null) {
                target = new Bakery(bakery, franchise);
                bakeryRepository.save(target);
                added++;
            } else {
                target.update(bakery, franchise);
            }

            mergeNew(shop.duplicateIds(), target, aliases, saved, now);
            merged += shop.duplicateIds().size();
        }

        for (Bakery bakery : saved.values()) {
            if (isOpen(bakery, openIds, corrected.get(bakery.getId()))) {
                bakery.reopen();
            } else if (!bakery.isClosed()) {
                bakery.close(now);
                closed++;
            }
        }

        return new Counts(source.openIds().size(), added, closed, merged, source.openIds().size() - source.bakeries().size());
    }

    /** 이 매장의 신고 중 하나라도 전에 합친 적이 있으면 그때 남긴 빵집. 없으면 null */
    private static Bakery findMergedInto(SplitBakeries.Shop shop, Map<String, String> aliases, Map<String, Bakery> saved) {
        return Stream.concat(Stream.of(shop.bakery().publicDataId()), shop.duplicateIds().stream())
            .map(aliases::get).filter(Objects::nonNull).map(saved::get).filter(Objects::nonNull).findFirst().orElse(null);
    }

    /** 아직 합치지 않은 신고만 target에 합치고 관리번호를 기억한다. */
    private void mergeNew(
        List<String> ids, Bakery target, Map<String, String> aliases, Map<String, Bakery> saved, LocalDateTime now
    ) {
        for (String id : ids) {
            if (aliases.containsKey(id) || id.equals(target.getPublicDataId())) continue;
            corrections.addAlias(id, target.getId());
            // sync가 끝에서 다시 영업 중으로 바꾸지 않게 뺀다.
            Bakery duplicate = saved.remove(id);
            if (duplicate != null && !merges.merge(duplicate.getId(), target.getId())) duplicate.close(now);
        }
    }

    /** 합친 관리번호가 영업 중이면 남긴 빵집을 영업 중으로 본다. */
    private static Set<String> followAliases(Set<String> openIds, Map<String, String> aliases) {
        return openIds.stream().map(id -> aliases.getOrDefault(id, id)).collect(Collectors.toSet());
    }

    /** 관리자가 영업 상태를 정한 곳은 공공데이터를 따르지 않는다. */
    private static boolean isOpen(Bakery bakery, Set<String> openIds, Correction correction) {
        if (correction != null && correction.closed() != null) return !correction.closed();
        return openIds.contains(bakery.getPublicDataId());
    }
}
