package com.crumbly.backend.course.service;

import com.crumbly.backend.comment.CommentLikes;
import com.crumbly.backend.comment.CommentSort;
import com.crumbly.backend.course.dto.CommentResponse;
import com.crumbly.backend.course.entity.CourseComment;
import com.crumbly.backend.course.repository.CommentRepository;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.notification.NotificationEvent;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.notification.NotificationType;
import com.crumbly.backend.user.AuthorResponse;
import com.crumbly.backend.user.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import java.util.Comparator;
import java.util.stream.Collectors;

/** 코스의 댓글. 코스를 볼 수 있는 사람만 읽고 쓰며, 고치고 지우는 일은 쓴 사람만 한다. */
@Service
@Transactional
public class CommentService {

    private static final ZoneId KOREA = ZoneId.of("Asia/Seoul");

    private final CommentRepository comments;
    private final CourseRepository courses;
    private final UserService users;
    private final CommentLikes likes;
    private final NotificationSink notifications;

    public CommentService(CommentRepository comments, CourseRepository courses, UserService users,
                          CommentLikes likes, NotificationSink notifications) {
        this.comments = comments;
        this.courses = courses;
        this.users = users;
        this.likes = likes;
        this.notifications = notifications;
    }

    @Transactional(readOnly = true)
    public List<CommentResponse> getComments(long courseId, Long viewerId, CommentSort sort) {
        requireVisible(courseId, viewerId);
        List<CourseComment> found = comments.findByCourseIdOrderById(courseId).stream()
            .filter(comment -> comment.isVisibleTo(viewerId)).toList();
        var authors = users.findAuthors(found.stream().map(CourseComment::getUserId).collect(Collectors.toSet()));
        var stats = likes.stats(CommentLikes.Kind.COURSE, found.stream().map(CourseComment::getId).toList(), viewerId);
        var order = sort == CommentSort.LIKES
            ? Comparator.comparingLong(CommentResponse::likeCount).reversed().thenComparing(Comparator.comparingLong(CommentResponse::commentId).reversed())
            : Comparator.comparingLong(CommentResponse::commentId).reversed();
        return found.stream().map(comment -> toResponse(comment, authors,
            stats.getOrDefault(comment.getId(), CommentLikes.Stats.EMPTY))).sorted(order).toList();
    }

    public CommentResponse add(long userId, long courseId, String text) {
        var course = courses.findVisible(courseId, userId).orElseThrow(CourseReader::notFound);
        var comment = comments.save(new CourseComment(courseId, userId, text.strip(), now()));
        notifications.record(new NotificationEvent(course.getUserId(), userId, NotificationType.COURSE_COMMENT,
            comment.getId(), courseId));
        return toResponse(comment, userId);
    }

    public CommentResponse edit(long userId, long courseId, long commentId, String text) {
        requireVisible(courseId, userId);
        var comment = findMine(userId, courseId, commentId);
        comment.edit(text.strip(), now());
        return toResponse(comment, userId);
    }

    /** 코스가 비공개로 바뀐 뒤에도 내 댓글은 지울 수 있다. */
    public void delete(long userId, long courseId, long commentId) {
        comments.delete(findMine(userId, courseId, commentId));
    }

    public CommentResponse setLiked(long userId, long courseId, long commentId, boolean liked) {
        requireVisible(courseId, userId);
        var comment = comments.findByIdAndCourseId(commentId, courseId).filter(found -> found.isVisibleTo(userId))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "댓글을 찾을 수 없습니다."));
        boolean created = likes.setLiked(CommentLikes.Kind.COURSE, commentId, userId, liked);
        if (created) notifications.record(new NotificationEvent(comment.getUserId(), userId,
            NotificationType.COURSE_COMMENT_LIKE, commentId, courseId));
        return toResponse(comment, userId);
    }

    private void requireVisible(long courseId, Long viewerId) {
        courses.findVisible(courseId, viewerId).orElseThrow(CourseReader::notFound);
    }

    private CourseComment findMine(long userId, long courseId, long commentId) {
        var comment = comments.findByIdAndCourseId(commentId, courseId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "댓글을 찾을 수 없습니다."));
        if (!comment.isWrittenBy(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "내가 쓴 댓글이 아닙니다.");
        }
        return comment;
    }

    private CommentResponse toResponse(CourseComment comment, Long viewerId) {
        var stats = likes.stats(CommentLikes.Kind.COURSE, List.of(comment.getId()), viewerId)
            .getOrDefault(comment.getId(), CommentLikes.Stats.EMPTY);
        return toResponse(comment, users.findAuthors(List.of(comment.getUserId())), stats);
    }

    private static CommentResponse toResponse(CourseComment comment, Map<Long, AuthorResponse> authors, CommentLikes.Stats stats) {
        return new CommentResponse(comment.getId(), authors.get(comment.getUserId()),
            comment.getCreatedAt().toLocalDate(), comment.getEditedAt() != null, comment.isHidden(),
            comment.getText(), stats.count(), stats.liked());
    }

    private static LocalDateTime now() {
        return LocalDateTime.now(KOREA);
    }
}
