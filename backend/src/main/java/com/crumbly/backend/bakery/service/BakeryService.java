package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.dto.BakeryDetailResponse;
import com.crumbly.backend.bakery.dto.BakeryListResponse;
import com.crumbly.backend.bakery.dto.BakerySearch;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.repository.BakeryRepository.AverageWait;
import com.crumbly.backend.bakery.repository.BakeryRepository.EatenKind;
import com.crumbly.backend.bakery.repository.BakeryRepository.LatestTip;
import com.crumbly.backend.bakery.repository.BakeryRepository.RegionCount;
import com.crumbly.backend.bakery.repository.BakeryRepository.ReviewSummary;
import org.springframework.data.domain.Limit;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class BakeryService {

    /** 전국에서 이름으로 찾을 때 돌려주는 최대 수 */
    private static final int NATIONWIDE_SIZE = 200;
    /** 코스에 이미 담은 곳(최대 20곳)을 빼고도 남을 만큼 */
    private static final int NEARBY_SIZE = 25;

    private final BakeryRepository bakeryRepository;

    public BakeryService(BakeryRepository bakeryRepository) {
        this.bakeryRepository = bakeryRepository;
    }

    /** 사람들이 남긴 기록이 많은 곳부터 돌려준다. */
    @Transactional(readOnly = true)
    public List<BakeryListResponse> search(BakerySearch search) {
        var insights = readInsights();
        return findOpen(search, insights).stream()
                .map(insights::describe)
                .filter(bakery -> search.kind() == null || search.kind().equals(bakery.topKind()))
                .filter(bakery -> !search.noWait() || hadNoWait(bakery))
                .sorted(Comparator.comparingLong(BakeryListResponse::reviewCount).reversed()
                        .thenComparing(bakery -> bakery.latestTip() == null))
                .toList();
    }

    public Map<String, Long> countByRegion() {
        return bakeryRepository.countOpenByRegion().stream()
                .collect(Collectors.toMap(RegionCount::getRegion, RegionCount::getTotal));
    }

    /** 코스에 이어서 담기 좋은 가까운 빵집 */
    @Transactional(readOnly = true)
    public List<BakeryListResponse> getNearby(long bakeryId) {
        return toListResponses(bakeryRepository.findNearby(bakeryId, NEARBY_SIZE));
    }

    /** 찜한 빵집을 최근에 찜한 순서로 돌려준다. 폐업한 곳도 사라지지 않게 함께 돌려준다. */
    public List<BakeryListResponse> getFavoriteBakeries(long userId) {
        return toListResponses(bakeryRepository.findFavorites(userId));
    }

    /** 이미 찜한 빵집을 다시 찜해도 결과가 같다. */
    @Transactional
    public void addFavorite(long userId, long bakeryId) {
        if (!bakeryRepository.existsById(bakeryId)) throw notFound();
        bakeryRepository.addFavorite(userId, bakeryId);
    }

    @Transactional
    public void removeFavorite(long userId, long bakeryId) {
        bakeryRepository.removeFavorite(userId, bakeryId);
    }

    /** 이미 만든 코스에서 열 수 있도록 폐업한 빵집도 돌려준다. */
    public BakeryDetailResponse getBakeryDetail(Long bakeryId) {
        return bakeryRepository.findById(bakeryId)
                .map(bakery -> new BakeryDetailResponse(
                        bakery, bakeryRepository.averageWaits(bakeryId).stream().findFirst().orElse(null)))
                .orElseThrow(BakeryService::notFound);
    }

    /** 전국의 빵집은 한 번에 보내기에 너무 많다. 지역도 이름도 고르지 않았으면 기록이 있는 곳만 찾는다. */
    private List<Bakery> findOpen(BakerySearch search, Insights insights) {
        if (search.region() != null) {
            return bakeryRepository.findOpen(search.region(), search.keywordPattern(), Limit.unlimited());
        }
        if (search.keyword() != null) {
            return bakeryRepository.findOpen(null, search.keywordPattern(), Limit.of(NATIONWIDE_SIZE));
        }
        return bakeryRepository.findOpenByIds(insights.bakeryIds());
    }

    private static boolean hadNoWait(BakeryListResponse bakery) {
        var tip = bakery.latestTip();
        return tip != null && tip.waitMinutes() != null && tip.waitMinutes() == 0;
    }

    private List<BakeryListResponse> toListResponses(List<Bakery> bakeries) {
        var insights = readInsights();
        return bakeries.stream().map(insights::describe).toList();
    }

    private Insights readInsights() {
        return new Insights(
                bakeryRepository.summarizeReviews().stream()
                        .collect(Collectors.toMap(ReviewSummary::getBakeryId, Function.identity())),
                // 많이 고른 종류가 먼저 오므로 처음 것만 남긴다.
                bakeryRepository.findEatenKinds().stream()
                        .collect(Collectors.toMap(EatenKind::getBakeryId, EatenKind::getKind, (first, next) -> first)),
                bakeryRepository.averageWaits(null).stream()
                        .collect(Collectors.toMap(AverageWait::getBakeryId, Function.identity())),
                bakeryRepository.findLatestTips().stream()
                        .collect(Collectors.toMap(LatestTip::getBakeryId, Function.identity())));
    }

    /** 사람들이 빵집에 남긴 기록. 빵집마다 따로 묻지 않도록 한 번에 읽는다. */
    private record Insights(
            Map<Long, ReviewSummary> reviews, Map<Long, String> topKinds, Map<Long, AverageWait> waits, Map<Long, LatestTip> tips
    ) {
        BakeryListResponse describe(Bakery bakery) {
            Long id = bakery.getId();
            return BakeryListResponse.of(bakery, reviews.get(id), topKinds.get(id), waits.get(id), tips.get(id));
        }

        Set<Long> bakeryIds() {
            var ids = new HashSet<>(reviews.keySet());
            ids.addAll(waits.keySet());
            ids.addAll(tips.keySet());
            return ids;
        }
    }

    private static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다.");
    }
}
