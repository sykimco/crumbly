package com.crumbly.backend.user;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

/** 회원이 직접 올린 프로필 사진. 누구나 볼 수 있다. */
@Service
@Transactional
public class UserPhotoService {

    private final JdbcClient jdbc;

    public UserPhotoService(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    public void save(long userId, byte[] image) {
        jdbc.sql("""
                INSERT INTO user_photo (user_id, image) VALUES (:userId, :image) AS added
                ON DUPLICATE KEY UPDATE image = added.image
                """)
            .param("userId", userId).param("image", image).update();
        // 사진을 바꾸면 주소도 바뀌게 해서, 브라우저가 저장해 둔 예전 사진을 보여주지 않게 한다.
        setUrl(userId, "/api/users/%d/photo?v=%d".formatted(userId, System.currentTimeMillis()));
    }

    public void remove(long userId) {
        jdbc.sql("DELETE FROM user_photo WHERE user_id = :userId").param("userId", userId).update();
        setUrl(userId, null);
    }

    @Transactional(readOnly = true)
    public byte[] get(long userId) {
        return jdbc.sql("SELECT image FROM user_photo WHERE user_id = :userId")
            .param("userId", userId).query((row, index) -> row.getBytes("image")).optional()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "프로필 사진이 없습니다."));
    }

    private void setUrl(long userId, String url) {
        jdbc.sql("UPDATE users SET profile_image_url = :url WHERE id = :userId")
            .param("url", url).param("userId", userId).update();
    }
}
