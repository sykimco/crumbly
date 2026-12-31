package com.crumbly.backend.bakery.dto;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryCorrections.Edit;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Stream;

/**
 * 관리자가 고칠 빵집
 *
 * @param correctedFields 직접 고친 칸의 이름. 비어 있으면 모두 공공데이터 값이다.
 * @param correctedBy     마지막으로 고친 관리자. 고친 적이 없거나 탈퇴했으면 null
 */
public record AdminBakeryResponse(
    long bakeryId, String name, String address, String phoneNumber, BigDecimal latitude, BigDecimal longitude, boolean closed,
    List<String> correctedFields, String correctedBy, LocalDateTime correctedAt
) {
    /** @param edit 고친 적이 없으면 null */
    public static AdminBakeryResponse of(Bakery bakery, Edit edit) {
        return new AdminBakeryResponse(
            bakery.getId(), bakery.getName(), bakery.getAddress(), bakery.getPhoneNumber(),
            bakery.getLatitude(), bakery.getLongitude(), bakery.isClosed(), listFields(edit),
            edit == null ? null : edit.adminNickname(), edit == null ? null : edit.correctedAt());
    }

    private static List<String> listFields(Edit edit) {
        if (edit == null) return List.of();
        var correction = edit.correction();
        return Stream.of(
            correction.name() == null ? null : "name",
            correction.address() == null ? null : "address",
            correction.phoneNumber() == null ? null : "phoneNumber",
            correction.latitude() == null ? null : "location",
            correction.closed() == null ? null : "closed"
        ).filter(field -> field != null).toList();
    }
}
