package com.crumbly.backend.content;

import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Objects;
import java.util.Set;

/** 커뮤니티 글과 코스에 넣는 사진. 쓰는 동안 먼저 올리고, 저장할 때 그 글이나 코스에 붙인다. */
@Service
@Transactional
public class ContentImageService {

    private final JdbcClient jdbc;

    public ContentImageService(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    public long save(long userId, byte[] image) {
        // 올리기만 하고 게시하지 않은 사진이 계속 쌓이지 않게 한다.
        jdbc.sql("""
                DELETE FROM content_image
                WHERE user_id = :userId AND post_id IS NULL AND course_id IS NULL AND created_at < NOW() - INTERVAL 7 DAY
                """)
            .param("userId", userId).update();

        var key = new GeneratedKeyHolder();
        jdbc.sql("INSERT INTO content_image (user_id, image) VALUES (:userId, :image)")
            .param("userId", userId).param("image", image).update(key);
        return Objects.requireNonNull(key.getKey()).longValue();
    }

    /** 게시하지 않은 사진, 비공개 코스와 숨긴 글의 사진은 올린 사람만 볼 수 있다. */
    @Transactional(readOnly = true)
    public byte[] get(long imageId, Long viewerId) {
        return jdbc.sql("""
                SELECT content_image.image FROM content_image
                LEFT JOIN course ON course.id = content_image.course_id
                LEFT JOIN user_post post ON post.id = content_image.post_id
                WHERE content_image.id = :imageId
                    AND (content_image.user_id = :viewerId
                        OR (post.id IS NOT NULL AND post.hidden_at IS NULL)
                        OR (course.is_public AND course.hidden_at IS NULL))
                """)
            .param("imageId", imageId).param("viewerId", viewerId)
            .query((row, index) -> row.getBytes("image")).optional()
            .orElseThrow(ContentImageService::notFound);
    }

    /** 관리자가 볼 사진. 게시한 글과 공개한 코스의 사진이면 숨긴 뒤에도 준다. */
    @Transactional(readOnly = true)
    public byte[] getPublished(long imageId) {
        return jdbc.sql("""
                SELECT content_image.image FROM content_image
                LEFT JOIN course ON course.id = content_image.course_id
                WHERE content_image.id = :imageId AND (content_image.post_id IS NOT NULL OR course.is_public)
                """)
            .param("imageId", imageId).query((row, index) -> row.getBytes("image")).optional()
            .orElseThrow(ContentImageService::notFound);
    }

    @Transactional(readOnly = true)
    public List<Long> findIdsInPost(long postId) {
        return findIds("post_id", postId);
    }

    @Transactional(readOnly = true)
    public List<Long> findIdsInCourse(long courseId) {
        return findIds("course_id", courseId);
    }

    private List<Long> findIds(String ownerColumn, long ownerId) {
        return jdbc.sql("SELECT id FROM content_image WHERE %s = :ownerId ORDER BY id".formatted(ownerColumn))
            .param("ownerId", ownerId).query(Long.class).list();
    }

    public void attachToPost(long userId, long postId, Set<Long> imageIds) {
        attach("post_id", postId, userId, imageIds);
    }

    public void attachToCourse(long userId, long courseId, Set<Long> imageIds) {
        attach("course_id", courseId, userId, imageIds);
    }

    private static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "사진을 찾을 수 없습니다.");
    }

    /** 쓴 사진을 붙이고, 고치면서 뺀 사진은 지운다. ownerColumn은 이 클래스가 정한 두 이름만 들어온다. */
    private void attach(String ownerColumn, long ownerId, long userId, Set<Long> imageIds) {
        // 빈 목록은 SQL의 IN에 넣을 수 없어서, 없는 번호인 0을 넣는다.
        List<Long> ids = imageIds.isEmpty() ? List.of(0L) : List.copyOf(imageIds);
        long usable = jdbc.sql("""
                SELECT COUNT(*) FROM content_image
                WHERE id IN (:ids) AND user_id = :userId
                    AND ((post_id IS NULL AND course_id IS NULL) OR %s = :ownerId)
                """.formatted(ownerColumn))
            .param("ids", ids).param("userId", userId).param("ownerId", ownerId).query(Long.class).single();
        if (usable < imageIds.size()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "넣을 수 없는 사진이 있습니다.");
        }

        jdbc.sql("UPDATE content_image SET %s = :ownerId WHERE id IN (:ids)".formatted(ownerColumn))
            .param("ownerId", ownerId).param("ids", ids).update();
        jdbc.sql("DELETE FROM content_image WHERE %s = :ownerId AND id NOT IN (:ids)".formatted(ownerColumn))
            .param("ownerId", ownerId).param("ids", ids).update();
    }
}
