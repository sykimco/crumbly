package com.crumbly.backend.moderation;

import com.crumbly.backend.TestData;
import com.crumbly.backend.comment.CommentSort;
import com.crumbly.backend.post.PostReader;
import com.crumbly.backend.post.PostRequest;
import com.crumbly.backend.post.PostService;
import com.crumbly.backend.user.WithdrawalService;
import jakarta.persistence.EntityManager;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

@SpringBootTest
@ActiveProfiles("test")
@Transactional
class ModerationPersistenceTest {
    @Autowired private JdbcTemplate jdbc;
    @Autowired private EntityManager entityManager;
    @Autowired private PostService posts;
    @Autowired private PostReader reader;
    @Autowired private ModerationService moderation;
    @Autowired private ReportService reports;
    @Autowired private WithdrawalService withdrawals;

    private long author;
    private long reader1;
    private long admin;
    private ContentRef post;

    @BeforeEach
    void setUp() {
        author = TestData.user(jdbc);
        reader1 = TestData.user(jdbc);
        admin = TestData.user(jdbc);
        post = new ContentRef(ContentType.POST, posts.add(author,
            new PostRequest("쿠폰 받아가세요", "{\"type\":\"doc\",\"content\":[]}", "링크로 들어오세요", null, null, List.of())));
        flush();
    }

    @Test
    void hiddenPostIsVisibleOnlyToItsAuthor() {
        hide(post);

        assertThatThrownBy(() -> reader.getPost(post.id(), reader1)).hasMessageContaining("404");
        assertThatThrownBy(() -> reader.getPost(post.id(), null)).hasMessageContaining("404");
        assertThat(reader.getPost(post.id(), author).hidden()).isTrue();
        assertThat(reader.getPostsOf(author, reader1)).isEmpty();
        assertThatThrownBy(() -> posts.addComment(reader1, post.id(), "댓글")).hasMessageContaining("404");
    }

    @Test
    void restoredPostIsVisibleAgainAndBothActionsAreLogged() {
        hide(post);
        moderation.restore(admin, post);
        flush();

        assertThat(reader.getPost(post.id(), reader1).hidden()).isFalse();
        assertThat(moderation.getDetail(post).logs()).hasSize(2);
        assertThat(countNotices(author)).isEqualTo(2);
    }

    @Test
    void hidingTwiceIsLoggedOnce() {
        hide(post);
        hide(post);
        assertThat(moderation.getDetail(post).logs()).hasSize(1);
    }

    @Test
    void hiddenCommentIsNotCounted() {
        long commentId = posts.addComment(author, post.id(), "숨길 댓글").commentId();
        flush();
        hide(new ContentRef(ContentType.POST_COMMENT, commentId));

        assertThat(posts.getComments(post.id(), reader1, CommentSort.RECENT)).isEmpty();
        assertThat(posts.getComments(post.id(), author, CommentSort.RECENT)).hasSize(1);
        assertThat(reader.getPost(post.id(), reader1).commentCount()).isZero();
    }

    @Test
    void memberReportsTheSamePostOnlyOnceAndNeverOwnPost() {
        report(reader1, Reason.SPAM);
        report(reader1, Reason.ABUSE);

        assertThat(reports.countOpen()).isEqualTo(1);
        assertThat(findGroup(true).reports()).hasSize(1);
        assertThatThrownBy(() -> report(author, Reason.SPAM)).hasMessageContaining("400");
    }

    @Test
    void hidingAPostFinishesItsReportsAndNotifiesTheReporters() {
        report(reader1, Reason.SPAM);
        report(admin, Reason.SPAM);
        hide(post);

        assertThat(reports.countOpen()).isZero();
        assertThat(findGroup(false).status()).isEqualTo(ReportStatus.HIDDEN);
        assertThat(countNotices(reader1)).isEqualTo(1);
    }

    @Test
    void dismissedReportKeepsThePostVisible() {
        report(reader1, Reason.OFF_TOPIC);
        reports.markChecking(admin, post);
        assertThat(findGroup(true).status()).isEqualTo(ReportStatus.CHECKING);

        reports.dismiss(admin, post);

        assertThat(reader.getPost(post.id(), reader1).hidden()).isFalse();
        assertThatThrownBy(() -> reports.dismiss(admin, post)).hasMessageContaining("409");
    }

    @Test
    void privateCourseCannotBeSeenOrReported() {
        jdbc.update("INSERT INTO course (user_id, title, transportation, is_public) VALUES (?, '나만 보는 코스', 'WALK', FALSE)", author);
        long courseId = jdbc.queryForObject("SELECT MAX(id) FROM course WHERE user_id = ?", Long.class, author);

        assertThatThrownBy(() -> moderation.getDetail(new ContentRef(ContentType.COURSE, courseId))).hasMessageContaining("404");
        assertThatThrownBy(() -> reports.report(reader1, new ReportRequest(ContentType.COURSE, courseId, Reason.SPAM, null)))
            .hasMessageContaining("404");
    }

    @Test
    void withdrawnMembersLeaveNoReportsButAdminLogsRemain() {
        report(reader1, Reason.SPAM);
        hide(post);
        withdrawals.withdraw(reader1);
        withdrawals.withdraw(admin);

        assertThat(jdbc.queryForObject("SELECT COUNT(*) FROM report WHERE reporter_id = ?", Long.class, reader1)).isZero();
        assertThat(moderation.getDetail(post).logs()).singleElement()
            .satisfies(entry -> assertThat(entry.adminNickname()).isNull());
    }

    private void hide(ContentRef ref) {
        moderation.hide(admin, ref, new HideRequest(Reason.SPAM, null, true));
        flush();
    }

    private void report(long userId, Reason reason) {
        reports.report(userId, new ReportRequest(post.type(), post.id(), reason, null));
    }

    private ReportGroup findGroup(boolean open) {
        return reports.getGroups(open).stream().filter(group -> group.type() == post.type() && group.id() == post.id())
            .findFirst().orElseThrow();
    }

    private long countNotices(long userId) {
        return jdbc.queryForObject("SELECT COUNT(*) FROM notification WHERE recipient_id = ? AND message IS NOT NULL",
            Long.class, userId);
    }

    /** 숨긴 시각은 DB에서 바로 바꾸므로 JPA가 들고 있던 값을 비운다. */
    private void flush() {
        entityManager.flush();
        entityManager.clear();
    }
}
