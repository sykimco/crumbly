package com.crumbly.backend.auth;

import com.crumbly.backend.audit.AdminAction;
import com.crumbly.backend.audit.AdminLog;
import com.crumbly.backend.common.KoreaTime;
import com.crumbly.backend.user.AuthorResponse;
import com.crumbly.backend.user.UserService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.simple.JdbcClient;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

/** 누가 관리자인지 정한다. 첫 관리자는 환경변수로 정하고, 그다음부터는 관리자가 추가한다. */
@Service
@Transactional
public class AdminMembers {

    private final JdbcClient jdbc;
    private final GoogleAccountService accounts;
    private final UserService users;
    private final AdminLog log;
    private final Set<String> listedEmails;

    public AdminMembers(
            JdbcClient jdbc, GoogleAccountService accounts, UserService users, AdminLog log,
            @Value("${crumbly.admin-emails:}") String adminEmails
    ) {
        this.jdbc = jdbc;
        this.accounts = accounts;
        this.users = users;
        this.log = log;
        this.listedEmails = Arrays.stream(adminEmails.split(","))
            .map(AdminMembers::normalize).filter(email -> !email.isEmpty()).collect(Collectors.toUnmodifiableSet());
    }

    @Transactional(readOnly = true)
    public boolean isAdmin(long userId) {
        return jdbc.sql("SELECT COUNT(*) FROM admin_member WHERE user_id = :userId")
            .param("userId", userId).query(Long.class).single() > 0;
    }

    /** 환경변수에 적힌 이메일로 로그인하면 관리자로 만든다. Google이 확인한 이메일만 믿는다. */
    public void grantIfListed(OidcUser user) {
        if (!Boolean.TRUE.equals(user.getEmailVerified()) || !isListed(user.getEmail())) return;
        accounts.find(user.getSubject()).ifPresent(member -> insert(member.id(), null));
    }

    @Transactional(readOnly = true)
    public List<AdminMember> findAll() {
        return jdbc.sql("""
                SELECT member.user_id, member.granted_at, user.nickname, user.avatar, user.profile_image_url, user.email,
                    granter.nickname AS granter
                FROM admin_member member
                JOIN users user ON user.id = member.user_id
                LEFT JOIN users granter ON granter.id = member.granted_by
                ORDER BY member.granted_at, member.user_id
                """)
            .query((row, index) -> new AdminMember(
                new AuthorResponse(row.getLong("user_id"), row.getString("nickname"), row.getString("avatar"),
                    row.getString("profile_image_url")),
                row.getString("email"), row.getTimestamp("granted_at").toLocalDateTime(), row.getString("granter"),
                isListed(row.getString("email"))))
            .list();
    }

    public void grant(long adminId, long userId) {
        var member = require(userId);
        if (insert(userId, adminId)) log.record(adminId, AdminAction.ADMIN_GRANTED, target(member), null, null);
    }

    public void revoke(long adminId, long userId) {
        if (adminId == userId) throw conflict("내 권한은 내가 뺄 수 없습니다.");
        var admin = findAll().stream().filter(found -> found.member().userId() == userId).findFirst()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "관리자를 찾을 수 없습니다."));
        // 권한을 빼도 다음에 로그인할 때 다시 생기므로 막는다.
        if (admin.listed()) throw conflict("환경변수로 정한 관리자는 환경변수에서 빼야 합니다.");
        jdbc.sql("DELETE FROM admin_member WHERE user_id = :userId").param("userId", userId).update();
        log.record(adminId, AdminAction.ADMIN_REVOKED, target(admin.member()), null, null);
    }

    /** 새로 관리자가 됐으면 true */
    private boolean insert(long userId, Long grantedBy) {
        return jdbc.sql("""
                INSERT INTO admin_member (user_id, granted_by, granted_at) VALUES (:userId, :grantedBy, :now)
                ON DUPLICATE KEY UPDATE user_id = user_id
                """)
            .param("userId", userId).param("grantedBy", grantedBy).param("now", KoreaTime.now()).update() == 1;
    }

    private AuthorResponse require(long userId) {
        return Optional.ofNullable(users.findAuthors(List.of(userId)).get(userId))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "회원을 찾을 수 없습니다."));
    }

    private boolean isListed(String email) {
        return email != null && listedEmails.contains(normalize(email));
    }

    private static AdminLog.Target target(AuthorResponse member) {
        return new AdminLog.Target(AdminLog.USER, member.userId(), member.nickname());
    }

    private static String normalize(String email) {
        return email.strip().toLowerCase(Locale.ROOT);
    }

    private static ResponseStatusException conflict(String message) {
        return new ResponseStatusException(HttpStatus.CONFLICT, message);
    }

    /**
     * @param grantedBy 권한을 준 관리자의 닉네임. 환경변수로 받았거나 그 관리자가 탈퇴했으면 null
     * @param listed    환경변수로 정한 관리자인지. 화면에서 뺄 수 없다.
     */
    public record AdminMember(
        AuthorResponse member, String email, LocalDateTime grantedAt, String grantedBy, boolean listed
    ) {
    }
}
