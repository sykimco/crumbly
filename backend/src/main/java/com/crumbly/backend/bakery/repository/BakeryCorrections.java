package com.crumbly.backend.bakery.repository;

import com.crumbly.backend.bakery.client.KoreanAddress;
import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.common.KoreaTime;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

/** 관리자가 공공데이터 대신 정한 것. 고친 값, 합친 관리번호, 서로 다른 가게라고 확인한 짝을 보관한다. */
@Repository
public class BakeryCorrections {

    private final JdbcClient jdbc;

    public BakeryCorrections(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    /** 빵집 번호마다 고친 값 */
    public Map<Long, Correction> findAll() {
        return jdbc.sql("SELECT * FROM bakery_correction")
            .query((row, index) -> Map.entry(row.getLong("bakery_id"), toCorrection(row))).list()
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }

    public Optional<Edit> find(long bakeryId) {
        return jdbc.sql("""
                SELECT correction.*, admin.nickname FROM bakery_correction correction
                LEFT JOIN users admin ON admin.id = correction.admin_id WHERE correction.bakery_id = :bakeryId
                """)
            .param("bakeryId", bakeryId)
            .query((row, index) -> new Edit(
                toCorrection(row), row.getString("nickname"), row.getTimestamp("corrected_at").toLocalDateTime()))
            .optional();
    }

    public void save(long bakeryId, long adminId, Correction correction) {
        jdbc.sql("""
                REPLACE INTO bakery_correction
                    (bakery_id, name, address, phone_number, latitude, longitude, closed, admin_id, corrected_at)
                VALUES (:bakeryId, :name, :address, :phoneNumber, :latitude, :longitude, :closed, :adminId, :now)
                """)
            .param("bakeryId", bakeryId).param("name", correction.name()).param("address", correction.address())
            .param("phoneNumber", correction.phoneNumber()).param("latitude", correction.latitude())
            .param("longitude", correction.longitude()).param("closed", correction.closed())
            .param("adminId", adminId).param("now", KoreaTime.now()).update();
    }

    public boolean remove(long bakeryId) {
        return jdbc.sql("DELETE FROM bakery_correction WHERE bakery_id = :bakeryId").param("bakeryId", bakeryId).update() == 1;
    }

    /** 합친 관리번호 → 남긴 빵집의 관리번호 */
    public Map<String, String> findAliases() {
        return jdbc.sql("""
                SELECT alias.public_data_id AS merged_id, bakery.public_data_id AS kept_id
                FROM bakery_alias alias JOIN bakery ON bakery.id = alias.bakery_id WHERE bakery.public_data_id IS NOT NULL
                """)
            .query((row, index) -> Map.entry(row.getString("merged_id"), row.getString("kept_id"))).list()
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }

    public void addAlias(String publicDataId, long bakeryId) {
        jdbc.sql("REPLACE INTO bakery_alias (public_data_id, bakery_id) VALUES (:publicDataId, :bakeryId)")
            .param("publicDataId", publicDataId).param("bakeryId", bakeryId).update();
    }

    public List<Pair> findDistinctPairs() {
        return jdbc.sql("SELECT first_id, second_id FROM bakery_distinct")
            .query((row, index) -> new Pair(row.getLong("first_id"), row.getLong("second_id"))).list();
    }

    public void addDistinct(Pair pair) {
        jdbc.sql("INSERT IGNORE INTO bakery_distinct (first_id, second_id) VALUES (:first, :second)")
            .param("first", pair.first()).param("second", pair.second()).update();
    }

    private static Correction toCorrection(ResultSet row) throws SQLException {
        return new Correction(row.getString("name"), row.getString("address"), row.getString("phone_number"),
            row.getBigDecimal("latitude"), row.getBigDecimal("longitude"), row.getObject("closed", Boolean.class));
    }

    /** 고치지 않은 값은 null이다. 전화번호를 지웠으면 빈 문자열이다. */
    public record Correction(
        String name, String address, String phoneNumber, BigDecimal latitude, BigDecimal longitude, Boolean closed
    ) {
        /** 공공데이터에서 받은 값 위에 고친 값을 덮는다. */
        public PublicBakery applyTo(PublicBakery source) {
            var place = address == null ? Optional.<KoreanAddress>empty() : KoreanAddress.parse(address);
            String phone = phoneNumber == null ? source.phoneNumber() : phoneNumber;
            return new PublicBakery(source.publicDataId(),
                name == null ? source.name() : name,
                address == null ? source.address() : address,
                place.map(KoreanAddress::region).orElse(source.region()),
                place.map(KoreanAddress::district).orElse(source.district()),
                phone == null || phone.isEmpty() ? null : phone,
                latitude == null ? source.latitude() : latitude,
                longitude == null ? source.longitude() : longitude);
        }
    }

    /** @param adminNickname 탈퇴한 관리자면 null */
    public record Edit(Correction correction, String adminNickname, LocalDateTime correctedAt) {
    }

    /** 순서가 없는 두 빵집. 늘 번호가 작은 쪽을 first에 둔다. */
    public record Pair(long first, long second) {
        public static Pair of(long one, long other) {
            return new Pair(Math.min(one, other), Math.max(one, other));
        }
    }
}
