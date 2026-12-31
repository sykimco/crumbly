package com.crumbly.backend.bakery.service;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryCorrections;
import com.crumbly.backend.bakery.repository.BakeryCorrections.Pair;
import com.crumbly.backend.bakery.repository.BakeryMergeRepository;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.service.SimilarBakeries.Clue;
import com.crumbly.backend.bakery.service.SimilarBakeries.Match;
import com.crumbly.backend.common.KoreaTime;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** 같은 가게로 보이는 빵집을 관리자가 합치거나, 서로 다른 가게라고 정한다. */
@Service
@Transactional
public class BakeryDuplicateService {

    /** 한 번에 보여줄 짝의 수 */
    private static final int MAX_PAIRS = 20;

    private final JdbcClient jdbc;
    private final BakeryRepository bakeries;
    private final BakeryMergeRepository merges;
    private final BakeryCorrections corrections;
    private final AdminLog log;

    public BakeryDuplicateService(
            JdbcClient jdbc, BakeryRepository bakeries, BakeryMergeRepository merges, BakeryCorrections corrections, AdminLog log
    ) {
        this.jdbc = jdbc;
        this.bakeries = bakeries;
        this.merges = merges;
        this.corrections = corrections;
        this.log = log;
    }

    @Transactional(readOnly = true)
    public Duplicates findDuplicates() {
        var matches = findMatches();
        var shown = matches.stream().limit(MAX_PAIRS).toList();
        var candidates = findCandidates(shown.stream()
            .flatMap(match -> Stream.of(match.pair().first(), match.pair().second())).collect(Collectors.toSet()));
        return new Duplicates(matches.size(), shown.stream().map(match -> new Duplicate(match.clue(),
            List.of(candidates.get(match.pair().first()), candidates.get(match.pair().second())))).toList());
    }

    @Transactional(readOnly = true)
    public int count() {
        return findMatches().size();
    }

    /**
     * removeId의 찜, 리뷰, 코스를 keepId로 옮긴다. 한 사람이 두 곳에 모두 리뷰를 쓴 것처럼 옮길 수 없는 기록이 있으면
     * 빵집을 지우지 않고 문 닫음으로 바꾼 뒤 false를 돌려준다.
     */
    public boolean merge(long adminId, long keepId, long removeId) {
        if (keepId == removeId) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "서로 다른 빵집을 골라주세요.");
        var kept = require(keepId);
        var removed = require(removeId);
        if (removed.getPublicDataId() != null) corrections.addAlias(removed.getPublicDataId(), keepId);
        boolean merged = merges.merge(removeId, keepId);
        if (!merged) removed.close(KoreaTime.now());
        log.record(adminId, AdminAction.BAKERY_MERGED, new AdminLog.Target(AdminLog.BAKERY, keepId, kept.getName()),
            "%s을(를) 합침".formatted(removed.getName()), null);
        return merged;
    }

    public void keepApart(long adminId, long oneId, long otherId) {
        var one = require(oneId);
        var other = require(otherId);
        corrections.addDistinct(Pair.of(oneId, otherId));
        log.record(adminId, AdminAction.BAKERY_KEPT_APART, new AdminLog.Target(AdminLog.BAKERY, oneId, one.getName()),
            "%s와(과) 다른 가게".formatted(other.getName()), null);
    }

    private List<Match> findMatches() {
        var shops = jdbc.sql("""
                SELECT id, name, address, latitude, longitude FROM bakery WHERE closed_at IS NULL AND NOT is_franchise ORDER BY id
                """)
            .query((row, index) -> new SimilarBakeries.Shop(row.getLong("id"), row.getString("name"), row.getString("address"),
                row.getDouble("latitude"), row.getDouble("longitude")))
            .list();
        var apart = new HashSet<>(corrections.findDistinctPairs());
        return SimilarBakeries.find(shops).stream().filter(match -> !apart.contains(match.pair())).toList();
    }

    private Map<Long, Candidate> findCandidates(Set<Long> ids) {
        if (ids.isEmpty()) return Map.of();
        return jdbc.sql("""
                SELECT bakery.*,
                    (SELECT COUNT(*) FROM review WHERE bakery_id = bakery.id) AS reviews,
                    (SELECT COUNT(*) FROM course_bakery WHERE bakery_id = bakery.id) AS courses
                FROM bakery WHERE id IN (:ids)
                """)
            .param("ids", ids)
            .query((row, index) -> new Candidate(row.getLong("id"), row.getString("name"), row.getString("address"),
                row.getString("phone_number"), row.getString("public_data_id"), row.getLong("reviews"), row.getLong("courses")))
            .list().stream().collect(Collectors.toMap(Candidate::bakeryId, candidate -> candidate));
    }

    private Bakery require(long bakeryId) {
        return bakeries.findById(bakeryId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다."));
    }

    /** @param total pairs에 다 담지 못한 것까지 센 수 */
    public record Duplicates(int total, List<Duplicate> pairs) {
    }

    /** @param clue 같은 가게로 본 까닭 */
    public record Duplicate(Clue clue, List<Candidate> candidates) {
    }

    public record Candidate(
        long bakeryId, String name, String address, String phoneNumber, String publicDataId, long reviewCount, long courseCount
    ) {
    }
}
