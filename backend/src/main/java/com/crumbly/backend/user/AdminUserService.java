package com.crumbly.backend.user;

import com.crumbly.backend.auth.AdminMembers;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.common.LikePattern;
import com.crumbly.backend.common.PageResponse;
import com.crumbly.backend.moderation.Content;
import com.crumbly.backend.moderation.ModerationService;
import com.crumbly.backend.moderation.ReportService;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/** 관리자가 회원을 찾아 활동을 보고 이용을 제한한다. */
@Service
@Transactional
public class AdminUserService {

    private static final int PAGE_SIZE = 20;

    private static final String REPORTED = """
        EXISTS (SELECT 1 FROM report
            JOIN moderated_content content
                ON content.content_type = report.target_type AND content.content_id = report.target_id
            WHERE content.author_id = user.id)
        """;
    private static final String RESTRICTED = """
        EXISTS (SELECT 1 FROM user_restriction restriction
            WHERE restriction.user_id = user.id AND restriction.lifted_at IS NULL
                AND (restriction.ends_at IS NULL OR restriction.ends_at > :now))
        """;

    private final JdbcClient jdbc;
    private final UserRestrictions restrictions;
    private final AdminMembers admins;
    private final ReportService reports;
    private final ModerationService moderation;

    public AdminUserService(
            JdbcClient jdbc, UserRestrictions restrictions, AdminMembers admins, ReportService reports,
            ModerationService moderation
    ) {
        this.jdbc = jdbc;
        this.restrictions = restrictions;
        this.admins = admins;
        this.reports = reports;
        this.moderation = moderation;
    }

    public enum Filter { ALL, REPORTED, RESTRICTED }

    /** 최근에 가입한 회원부터 준다. keyword는 닉네임이나 이메일이다. */
    @Transactional(readOnly = true)
    public PageResponse<UserSummary> search(Filter filter, String keyword, int page) {
        String where = " WHERE (:pattern IS NULL OR user.nickname LIKE :pattern ESCAPE '!' OR user.email LIKE :pattern ESCAPE '!') "
            + switch (filter) {
                case ALL -> "";
                case REPORTED -> " AND " + REPORTED;
                case RESTRICTED -> " AND " + RESTRICTED;
            };
        String pattern = LikePattern.of(keyword);
        int offset = Math.max(page, 0) * PAGE_SIZE;
        long total = jdbc.sql("SELECT COUNT(*) FROM users user" + where)
            .param("pattern", pattern).param("now", KoreaTime.now()).query(Long.class).single();
        var found = find(where + " ORDER BY user.id DESC LIMIT :size OFFSET :offset", pattern, null, PAGE_SIZE, offset);
        return new PageResponse<>(found, total, Math.max(page, 0), PAGE_SIZE);
    }

    @Transactional(readOnly = true)
    public UserDetail getDetail(long userId) {
        return new UserDetail(require(userId), admins.isAdmin(userId), moderation.getActivity(userId), restrictions.findAll(userId));
    }

    public void restrict(long adminId, long userId, Integer days, String reason) {
        if (admins.isAdmin(userId)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "관리자는 이용을 제한할 수 없습니다. 권한을 먼저 빼주세요.");
        }
        restrictions.restrict(adminId, require(userId).member(), days, reason);
    }

    public void release(long adminId, long userId) {
        restrictions.release(adminId, require(userId).member());
    }

    private UserSummary require(long userId) {
        return find(" WHERE user.id = :userId LIMIT :size OFFSET :offset", null, userId, 1, 0).stream().findFirst()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
    }

    /** 공개하지 않은 코스는 세지 않는다. */
    private List<UserSummary> find(String condition, String pattern, Long userId, int size, int offset) {
        var rows = jdbc.sql("""
                SELECT user.id, user.nickname, user.avatar, user.profile_image_url, user.email, user.created_at,
                    (SELECT COUNT(*) FROM user_post WHERE user_id = user.id)
                        + (SELECT COUNT(*) FROM course WHERE user_id = user.id AND is_public) AS articles,
                    (SELECT COUNT(*) FROM user_post_comment WHERE user_id = user.id)
                        + (SELECT COUNT(*) FROM course_comment WHERE user_id = user.id) AS comments,
                    (SELECT COUNT(*) FROM review WHERE user_id = user.id) AS reviews
                FROM users user
                """ + condition)
            .param("pattern", pattern).param("userId", userId).param("now", KoreaTime.now())
            .param("size", size).param("offset", offset)
            .query((row, index) -> new UserSummary(
                new AuthorResponse(row.getLong("id"), row.getString("nickname"), row.getString("avatar"),
                    row.getString("profile_image_url")),
                row.getString("email"), row.getTimestamp("created_at").toLocalDateTime(),
                row.getLong("articles"), row.getLong("comments"), row.getLong("reviews"), 0, null))
            .list();
        var received = reports.countByAuthor(rows.stream().map(row -> row.member().userId()).toList());
        return rows.stream().map(row -> row.with(
            received.getOrDefault(row.member().userId(), 0L), restrictions.findCurrent(row.member().userId()))).toList();
    }

    /**
     * @param articleCount 글과 공개한 코스의 수
     * @param reportCount  이 회원이 쓴 글에 온 신고 수
     * @param restriction  이용이 제한된 회원이 아니면 null
     */
    public record UserSummary(
        AuthorResponse member, String email, LocalDateTime joinedAt,
        long articleCount, long commentCount, long reviewCount, long reportCount, UserRestrictions.Restriction restriction
    ) {
        UserSummary with(long reports, Optional<UserRestrictions.Restriction> current) {
            return new UserSummary(member, email, joinedAt, articleCount, commentCount, reviewCount, reports, current.orElse(null));
        }
    }

    public record UserDetail(
        UserSummary summary, boolean admin, List<Content> activity, List<UserRestrictions.History> restrictions
    ) {
    }
}
