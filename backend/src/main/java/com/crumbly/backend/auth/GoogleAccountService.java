package com.crumbly.backend.auth;

import java.sql.Statement;
import java.util.Optional;
import java.util.concurrent.ThreadLocalRandom;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.OAuth2Error;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.support.TransactionTemplate;
import org.springframework.web.server.ResponseStatusException;

@Service
public class GoogleAccountService {
    private final JdbcTemplate jdbc;
    private final TransactionTemplate transactions;

    public GoogleAccountService(JdbcTemplate jdbc, TransactionTemplate transactions) {
        this.jdbc = jdbc;
        this.transactions = transactions;
    }

    public void registerIfNew(OidcUser user) {
        if (find(user.getSubject()).isPresent()) {
            return;
        }

        try {
            transactions.executeWithoutResult(status -> createAccount(user));
        } catch (DuplicateKeyException exception) {
            // A concurrent login may have already created the account.
            if (find(user.getSubject()).isEmpty()) {
                throw new OAuth2AuthenticationException(
                    new OAuth2Error("account_conflict"), exception);
            }
        }
    }

    public Optional<Member> find(String subject) {
        return jdbc.query("""
            SELECT u.id, u.nickname, u.avatar, u.profile_image_url
            FROM users u
            JOIN user_social_account a ON a.user_id = u.id
            WHERE a.provider = 'google' AND a.provider_user_id = ?
            """, (row, index) -> new Member(
                row.getLong("id"), row.getString("nickname"), row.getString("avatar"), row.getString("profile_image_url")),
            subject).stream().findFirst();
    }

    /** 지금 로그인한 회원. 로그인하지 않았으면 401로 응답한다. */
    public Member getCurrent(OidcUser user) {
        return Optional.ofNullable(user)
            .flatMap(value -> find(value.getSubject()))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED));
    }

    private void createAccount(OidcUser user) {
        String email = Boolean.TRUE.equals(user.getEmailVerified()) ? user.getEmail() : null;
        String name = Optional.ofNullable(user.getFullName())
            .filter(value -> !value.isBlank())
            .map(value -> value.codePoints().limit(50).collect(
                StringBuilder::new, StringBuilder::appendCodePoint, StringBuilder::append).toString())
            .orElse("Crumbly");
        String nickname = pickNickname();
        var keys = new GeneratedKeyHolder();

        jdbc.update(connection -> {
            var statement = connection.prepareStatement("""
                INSERT INTO users (email, name, nickname) VALUES (?, ?, ?)
                """, Statement.RETURN_GENERATED_KEYS);
            statement.setString(1, email);
            statement.setString(2, name);
            statement.setString(3, nickname);
            return statement;
        }, keys);

        jdbc.update("""
            INSERT INTO user_social_account (provider, provider_user_id, user_id)
            VALUES ('google', ?, ?)
            """, user.getSubject(), keys.getKey());
    }

    /** 가입할 때 임시로 붙이는 이름. 프로필에서 바꿀 수 있다. */
    private String pickNickname() {
        while (true) {
            String nickname = "빵친구" + ThreadLocalRandom.current().nextInt(100_000, 1_000_000);
            Integer used = jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE nickname = ?", Integer.class, nickname);
            if (used != null && used == 0) return nickname;
        }
    }

    public record Member(long id, String nickname, String avatar, String photoUrl) {}
}
