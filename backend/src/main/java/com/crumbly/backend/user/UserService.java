package com.crumbly.backend.user;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/** 회원의 프로필을 조회하고 고친다. */
@Service
public class UserService {

    private final NamedParameterJdbcTemplate jdbc;

    public UserService(NamedParameterJdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    /** viewerId는 보고 있는 회원이고, 로그인하지 않았으면 null이다. */
    @Transactional(readOnly = true)
    public ProfileResponse getProfile(long userId, Long viewerId) {
        var id = new MapSqlParameterSource("userId", userId).addValue("viewerId", viewerId);
        List<String> breads = jdbc.queryForList(
            "select bread_category from user_preferred_bread_category where user_id = :userId order by id", id, String.class);
        List<String> traits = jdbc.queryForList(
            "select name from user_taste_tag where user_id = :userId order by id", id, String.class);

        return jdbc.query("""
                select id, nickname, avatar, profile_image_url, introduction,
                    (select count(*) from user_follow where following_id = users.id) as follower_count,
                    (select count(*) from user_follow where follower_id = users.id) as following_count,
                    exists (select 1 from user_follow
                        where follower_id = :viewerId and following_id = users.id) as is_following
                from users where id = :userId
                """, id, (row, index) -> new ProfileResponse(
                    row.getLong("id"), row.getString("nickname"), row.getString("avatar"),
                    row.getString("profile_image_url"), row.getString("introduction") == null ? "" : row.getString("introduction"),
                    breads, traits,
                    row.getInt("follower_count"), row.getInt("following_count"), row.getBoolean("is_following")))
            .stream().findFirst()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
    }

    @Transactional
    public ProfileResponse updateProfile(long userId, ProfileRequest request) {
        try {
            jdbc.update("""
                update users set nickname = :nickname, avatar = :avatar, introduction = :introduction where id = :userId
                """, Map.of("userId", userId, "nickname", request.nickname(), "avatar", request.avatar(),
                "introduction", request.introduction().strip()));
        } catch (DuplicateKeyException exception) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 쓰고 있는 닉네임입니다.", exception);
        }

        jdbc.update("delete from user_preferred_bread_category where user_id = :userId", Map.of("userId", userId));
        for (String bread : new LinkedHashSet<>(request.favoriteBreads())) {
            jdbc.update("insert into user_preferred_bread_category (user_id, bread_category) values (:userId, :bread)",
                Map.of("userId", userId, "bread", bread));
        }
        jdbc.update("delete from user_taste_tag where user_id = :userId", Map.of("userId", userId));
        for (String trait : new LinkedHashSet<>(request.traits())) {
            jdbc.update("insert into user_taste_tag (user_id, name) values (:userId, :trait)",
                Map.of("userId", userId, "trait", trait));
        }
        return getProfile(userId, userId);
    }

    /** 코스와 댓글 목록에 붙일 글쓴이를 한 번에 찾는다. */
    public Map<Long, AuthorResponse> findAuthors(Collection<Long> userIds) {
        if (userIds.isEmpty()) return Map.of();
        return jdbc.query("select id, nickname, avatar, profile_image_url from users where id in (:userIds)",
                Map.of("userIds", userIds), (row, index) -> new AuthorResponse(
                    row.getLong("id"), row.getString("nickname"), row.getString("avatar"), row.getString("profile_image_url")))
            .stream().collect(Collectors.toMap(AuthorResponse::userId, Function.identity()));
    }
}
