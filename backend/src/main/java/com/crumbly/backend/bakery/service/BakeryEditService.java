package com.crumbly.backend.bakery.service;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.bakery.client.KoreanAddress;
import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.dto.AdminBakeryResponse;
import com.crumbly.backend.bakery.dto.BakeryEditRequest;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryCorrections;
import com.crumbly.backend.bakery.repository.BakeryCorrections.Correction;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.bakery.repository.BakerySyncHistory;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.common.LikePattern;
import org.springframework.data.domain.Limit;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;

/** 공공데이터가 틀렸거나 비어 있는 빵집을 관리자가 직접 고친다. 고친 값은 다음에 받을 때 덮어쓰지 않는다. */
@Service
@Transactional
public class BakeryEditService {

    private static final int SEARCH_SIZE = 20;

    private final BakeryRepository bakeries;
    private final BakeryCorrections corrections;
    private final BakerySyncHistory history;
    private final AdminLog log;

    public BakeryEditService(
            BakeryRepository bakeries, BakeryCorrections corrections, BakerySyncHistory history, AdminLog log
    ) {
        this.bakeries = bakeries;
        this.corrections = corrections;
        this.history = history;
        this.log = log;
    }

    /** 문을 닫은 곳과 프랜차이즈도 찾는다. */
    @Transactional(readOnly = true)
    public List<AdminBakeryResponse> search(String keyword) {
        String pattern = LikePattern.of(keyword);
        if (pattern == null) return List.of();
        return bakeries.findAnyByNameOrAddress(pattern, Limit.of(SEARCH_SIZE)).stream()
            .map(bakery -> AdminBakeryResponse.of(bakery, null)).toList();
    }

    @Transactional(readOnly = true)
    public AdminBakeryResponse get(long bakeryId) {
        return describe(require(bakeryId));
    }

    /** 저장하지 못한 빵집의 빈 곳을 채워 새로 넣는다. */
    public AdminBakeryResponse add(long adminId, String publicDataId, BakeryEditRequest request) {
        if (history.findUnsaved(publicDataId).isEmpty()) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "저장하지 못한 빵집이 아니거나 이미 채웠습니다.");
        }
        var correction = new Correction(request.name().strip(), request.address().strip(), request.phoneNumber().strip(),
            request.latitude(), request.longitude(), null);
        var bakery = new Bakery(toSource(publicDataId, request), Franchise.matches(correction.name()));
        if (request.closed()) bakery.close(KoreaTime.now());
        bakeries.saveAndFlush(bakery);
        corrections.save(bakery.getId(), adminId, correction);
        log.record(adminId, AdminAction.BAKERY_ADDED, toTarget(bakery), null, null);
        return describe(bakery);
    }

    /** 지금 값과 다르게 적은 칸만 고친 것으로 남긴다. 나머지 칸은 계속 공공데이터를 따른다. */
    public AdminBakeryResponse edit(long adminId, long bakeryId, BakeryEditRequest request) {
        var bakery = require(bakeryId);
        var source = toSource(bakery.getPublicDataId(), request);
        var before = corrections.find(bakeryId).map(BakeryCorrections.Edit::correction)
            .orElse(new Correction(null, null, null, null, null, null));
        boolean moved = !isSame(bakery.getLatitude(), source.latitude()) || !isSame(bakery.getLongitude(), source.longitude());
        String phone = bakery.getPhoneNumber() == null ? "" : bakery.getPhoneNumber();
        String nextPhone = request.phoneNumber().strip();
        var next = new Correction(
            bakery.getName().equals(source.name()) ? before.name() : source.name(),
            bakery.getAddress().equals(source.address()) ? before.address() : source.address(),
            phone.equals(nextPhone) ? before.phoneNumber() : nextPhone,
            moved ? source.latitude() : before.latitude(), moved ? source.longitude() : before.longitude(),
            bakery.isClosed() == request.closed() ? before.closed() : (Boolean) request.closed());
        if (next.equals(before)) return describe(bakery);

        bakery.update(source, Franchise.matches(source.name()));
        if (request.closed()) bakery.close(KoreaTime.now());
        else bakery.reopen();
        corrections.save(bakeryId, adminId, next);
        log.record(adminId, AdminAction.BAKERY_EDITED, toTarget(bakery), null, null);
        return describe(bakery);
    }

    /** 고친 값을 버린다. 공공데이터 값은 따로 보관하지 않으므로 다음에 받을 때 돌아온다. */
    public AdminBakeryResponse reset(long adminId, long bakeryId) {
        var bakery = require(bakeryId);
        if (corrections.remove(bakeryId)) log.record(adminId, AdminAction.BAKERY_RESET, toTarget(bakery), null, null);
        return describe(bakery);
    }

    private AdminBakeryResponse describe(Bakery bakery) {
        return AdminBakeryResponse.of(bakery, corrections.find(bakery.getId()).orElse(null));
    }

    private Bakery require(long bakeryId) {
        return bakeries.findById(bakeryId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다."));
    }

    private static PublicBakery toSource(String publicDataId, BakeryEditRequest request) {
        String address = request.address().strip();
        String phone = request.phoneNumber().strip();
        var place = KoreanAddress.parse(address).orElseThrow(() -> new ResponseStatusException(
            HttpStatus.BAD_REQUEST, "주소는 '대전광역시 중구 …'처럼 시·도부터 적어야 합니다."));
        return new PublicBakery(publicDataId, request.name().strip(), address, place.region(), place.district(),
            phone.isEmpty() ? null : phone, request.latitude(), request.longitude());
    }

    /** 36.3과 36.3000000을 같은 값으로 본다. */
    private static boolean isSame(BigDecimal one, BigDecimal other) {
        return one.compareTo(other) == 0;
    }

    private static AdminLog.Target toTarget(Bakery bakery) {
        return new AdminLog.Target(AdminLog.BAKERY, bakery.getId(), bakery.getName());
    }
}
