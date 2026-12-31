package com.crumbly.backend.moderation;

import com.crumbly.backend.common.PageResponse;
import com.crumbly.backend.user.AuthorResponse;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.function.Function;
import java.util.stream.Collectors;

/** 다섯 종류의 글을 moderated_content 뷰로 한꺼번에 찾고, 숨긴 시각을 바꾼다. */
@Repository
class ContentRepository {

    private static final String FROM = """
        FROM moderated_content content JOIN users author ON author.id = content.author_id
        """;
    private static final String REPORT_COUNT = """
        (SELECT COUNT(*) FROM report
            WHERE report.target_type = content.content_type AND report.target_id = content.content_id)
        """;
    private static final String SELECT =
        "SELECT content.*, author.nickname, author.avatar, author.profile_image_url, " + REPORT_COUNT + " AS report_count " + FROM;
    private static final String NEWEST = " ORDER BY content.created_at DESC, content.content_id DESC ";

    private final JdbcClient jdbc;

    ContentRepository(JdbcClient jdbc) {
        this.jdbc = jdbc;
    }

    Optional<Content> find(ContentRef ref) {
        return Optional.ofNullable(findAll(List.of(ref)).get(ref));
    }

    /** 지웠거나 비공개로 바뀐 글은 결과에서 빠진다. */
    Map<ContentRef, Content> findAll(Collection<ContentRef> refs) {
        if (refs.isEmpty()) return Map.of();
        List<Object[]> keys = refs.stream().map(ref -> new Object[]{ref.type().name(), ref.id()}).toList();
        return jdbc.sql(SELECT + "WHERE (content.content_type, content.content_id) IN (:keys)")
            .param("keys", keys).query(ContentRepository::toContent).list()
            .stream().collect(Collectors.toMap(Content::ref, Function.identity()));
    }

    PageResponse<Content> search(ContentSearch search, int page, int size) {
        String where = """
            WHERE content.content_type IN (:types)
                AND (:hidden IS NULL OR (content.hidden_at IS NOT NULL) = :hidden)
                AND (:pattern IS NULL OR content.title LIKE :pattern ESCAPE '!' OR content.body LIKE :pattern ESCAPE '!'
                    OR content.parent_title LIKE :pattern ESCAPE '!' OR author.nickname LIKE :pattern ESCAPE '!')
            """ + (search.reported() ? " AND " + REPORT_COUNT + " > 0 " : "");
        var params = new MapSqlParameterSource("types", search.types().stream().map(ContentType::name).toList())
            .addValue("hidden", search.hidden()).addValue("pattern", search.pattern())
            .addValue("size", size).addValue("offset", (long) page * size);
        long total = jdbc.sql("SELECT COUNT(*) " + FROM + where).paramSource(params).query(Long.class).single();
        var items = jdbc.sql(SELECT + where + NEWEST + "LIMIT :size OFFSET :offset").paramSource(params)
            .query(ContentRepository::toContent).list();
        return new PageResponse<>(items, total, page, size);
    }

    List<Content> findByAuthor(long authorId, int size) {
        return jdbc.sql(SELECT + "WHERE content.author_id = :authorId" + NEWEST + "LIMIT :size")
            .param("authorId", authorId).param("size", size).query(ContentRepository::toContent).list();
    }

    long countComments(ContentRef ref) {
        return jdbc.sql("SELECT COUNT(*) FROM moderated_content WHERE parent_type = :type AND parent_id = :id AND rating IS NULL")
            .param("type", ref.type().name()).param("id", ref.id()).query(Long.class).single();
    }

    /** 이미 숨긴 글이면 false. 두 관리자가 함께 눌러도 한 번만 기록하려고 쓴다. */
    boolean hide(ContentRef ref, LocalDateTime now) {
        return jdbc.sql("UPDATE " + ref.type().table + " SET hidden_at = :now WHERE id = :id AND hidden_at IS NULL")
            .param("now", now).param("id", ref.id()).update() == 1;
    }

    /** 숨기지 않은 글이면 false */
    boolean restore(ContentRef ref) {
        return jdbc.sql("UPDATE " + ref.type().table + " SET hidden_at = NULL WHERE id = :id AND hidden_at IS NOT NULL")
            .param("id", ref.id()).update() == 1;
    }

    private static Content toContent(ResultSet row, int index) throws SQLException {
        BigDecimal rating = row.getBigDecimal("rating");
        String parentType = row.getString("parent_type");
        return new Content(
            ContentType.valueOf(row.getString("content_type")), row.getLong("content_id"),
            new AuthorResponse(row.getLong("author_id"), row.getString("nickname"), row.getString("avatar"),
                row.getString("profile_image_url")),
            row.getString("title"), row.getString("body"), rating == null ? null : rating.intValue(),
            parentType == null ? null : new Content.Parent(parentType, row.getLong("parent_id"), row.getString("parent_title")),
            row.getTimestamp("created_at").toLocalDateTime(), row.getTimestamp("hidden_at") != null,
            row.getLong("report_count"));
    }
}
