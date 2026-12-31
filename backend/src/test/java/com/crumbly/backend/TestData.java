package com.crumbly.backend;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.springframework.jdbc.core.JdbcTemplate;

import java.math.BigDecimal;
import java.util.UUID;

/** MySQL 회귀 테스트의 데이터. 각 테스트 트랜잭션이 끝나면 모두 롤백된다. */
public final class TestData {
    private TestData() {
    }

    public static long user(JdbcTemplate jdbc) {
        String unique = UUID.randomUUID().toString();
        String email = "test-" + unique + "@example.invalid";
        jdbc.update("INSERT INTO users (email, name, nickname) VALUES (?, ?, ?)",
            email, "테스트 회원", "test" + unique.substring(0, 12));
        return jdbc.queryForObject("SELECT id FROM users WHERE email = ?", Long.class, email);
    }

    public static Bakery bakery(BakeryRepository repository, String name, BigDecimal latitude) {
        var source = new PublicBakery("test-" + UUID.randomUUID(), name, "대전광역시 중구 중앙로 1",
            "대전", "중구", null, latitude, new BigDecimal("127.4275000"));
        return repository.saveAndFlush(new Bakery(source, false));
    }
}
