package com.crumbly.backend.user;

import com.crumbly.backend.notification.NotificationEvent;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.notification.NotificationType;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

/** 회원 사이의 팔로우. 숫자는 UserService가 프로필과 함께 센다. */
@Service
@Transactional
public class FollowService {

    private final NamedParameterJdbcTemplate jdbc;
    private final UserService users;
    private final NotificationSink notifications;

    public FollowService(NamedParameterJdbcTemplate jdbc, UserService users, NotificationSink notifications) {
        this.jdbc = jdbc;
        this.users = users;
        this.notifications = notifications;
    }

    /** 이미 팔로우한 사람을 다시 팔로우해도 결과가 같다. */
    public ProfileResponse follow(long userId, long targetId) {
        if (userId == targetId) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "나를 팔로우할 수 없습니다.");
        users.getProfile(targetId, userId);
        int inserted = jdbc.update("""
            insert ignore into user_follow (follower_id, following_id) values (:userId, :targetId)
            """, Map.of("userId", userId, "targetId", targetId));
        if (inserted == 1) notifications.record(new NotificationEvent(targetId, userId,
            NotificationType.FOLLOW, userId, null));
        return users.getProfile(targetId, userId);
    }

    public ProfileResponse unfollow(long userId, long targetId) {
        jdbc.update("delete from user_follow where follower_id = :userId and following_id = :targetId",
            Map.of("userId", userId, "targetId", targetId));
        return users.getProfile(targetId, userId);
    }

    /** 나를 팔로우하는 사람. 최근에 팔로우한 사람부터 */
    @Transactional(readOnly = true)
    public List<PersonResponse> getFollowers(long userId) {
        return findPeople("""
            select person.*, exists (
                select 1 from user_follow back where back.follower_id = :userId and back.following_id = person.id
            ) as is_following
            from user_follow follow join users person on person.id = follow.follower_id
            where follow.following_id = :userId order by follow.id desc
            """, userId);
    }

    /** 내가 팔로우하는 사람. 최근에 팔로우한 사람부터 */
    @Transactional(readOnly = true)
    public List<PersonResponse> getFollowings(long userId) {
        return findPeople("""
            select person.*, true as is_following
            from user_follow follow join users person on person.id = follow.following_id
            where follow.follower_id = :userId order by follow.id desc
            """, userId);
    }

    private List<PersonResponse> findPeople(String sql, long userId) {
        return jdbc.query(sql, Map.of("userId", userId), (row, index) -> new PersonResponse(
            row.getLong("id"), row.getString("nickname"), row.getString("avatar"), row.getString("profile_image_url"),
            row.getString("introduction") == null ? "" : row.getString("introduction"), row.getBoolean("is_following")));
    }
}
