package com.crumbly.backend.comment;

import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.Collection;
import java.util.Map;
import java.util.stream.Collectors;

/** 두 댓글 영역이 공유하는 좋아요 저장과 집계. 테이블 이름은 내부 enum으로만 선택한다. */
@Service
public class CommentLikes {
    public enum Kind {
        COURSE("course_comment_like"), POST("user_post_comment_like");
        private final String table;
        Kind(String table) { this.table = table; }
    }

    public record Stats(long count, boolean liked) {
        public static final Stats EMPTY = new Stats(0, false);
    }

    private final NamedParameterJdbcTemplate jdbc;

    public CommentLikes(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** 새로 좋아요를 저장한 경우에만 true. */
    public boolean setLiked(Kind kind, long commentId, long userId, boolean liked) {
        var params = Map.of("commentId", commentId, "userId", userId);
        if (liked) return jdbc.update("INSERT IGNORE INTO " + kind.table + " (comment_id, user_id) VALUES (:commentId, :userId)", params) == 1;
        jdbc.update("DELETE FROM " + kind.table + " WHERE comment_id = :commentId AND user_id = :userId", params);
        return false;
    }

    public Map<Long, Stats> stats(Kind kind, Collection<Long> ids, Long viewerId) {
        if (ids.isEmpty()) return Map.of();
        return jdbc.query("SELECT comment_id, count(*) AS total, "
            + "sum(CASE WHEN user_id = :viewerId THEN 1 ELSE 0 END) AS mine FROM " + kind.table
            + " WHERE comment_id IN (:ids) GROUP BY comment_id",
            new MapSqlParameterSource().addValue("ids", ids).addValue("viewerId", viewerId),
            (row, index) -> Map.entry(row.getLong("comment_id"),
                new Stats(row.getLong("total"), row.getLong("mine") > 0)))
            .stream().collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));
    }
}
