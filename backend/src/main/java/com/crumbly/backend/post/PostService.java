package com.crumbly.backend.post;

import com.crumbly.backend.content.ContentImageService;
import com.crumbly.backend.content.RichContent;
import com.crumbly.backend.comment.CommentLikes;
import com.crumbly.backend.comment.CommentSort;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.notification.NotificationEvent;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.notification.NotificationType;
import com.crumbly.backend.user.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneId;
import java.util.List;
import java.util.Comparator;
import java.util.Objects;
import java.util.Set;
import java.util.stream.Collectors;

/** 글과 댓글을 쓰고 고치고 지운다. 고치고 지우는 일은 쓴 사람만 할 수 있다. */
@Service
@Transactional
public class PostService {

    private static final ZoneId KOREA = ZoneId.of("Asia/Seoul");

    private final PostRepository posts;
    private final PostCommentRepository comments;
    private final CourseRepository courses;
    private final UserService users;
    private final ContentImageService images;
    private final RichContent richContent;
    private final CommentLikes likes;
    private final NotificationSink notifications;

    public PostService(
            PostRepository posts, PostCommentRepository comments, CourseRepository courses, UserService users,
            ContentImageService images, RichContent richContent, CommentLikes likes, NotificationSink notifications
    ) {
        this.posts = posts;
        this.comments = comments;
        this.courses = courses;
        this.users = users;
        this.images = images;
        this.richContent = richContent;
        this.likes = likes;
        this.notifications = notifications;
    }

    public long add(long userId, PostRequest request) {
        Set<Long> imageIds = richContent.readImageIds(request.content(), request.coverImageId());
        requireAttachable(userId, request.courseId());
        var post = new Post(userId, now());
        post.write(request);
        long postId = posts.save(post).getId();
        images.attachToPost(userId, postId, imageIds);
        return postId;
    }

    public void edit(long userId, long postId, PostRequest request) {
        var post = findMine(userId, postId);
        // 이미 붙어 있던 코스는 나중에 비공개로 바뀌었어도 그대로 둘 수 있다.
        if (!Objects.equals(request.courseId(), post.getCourseId())) requireAttachable(userId, request.courseId());
        images.attachToPost(userId, postId, richContent.readImageIds(request.content(), request.coverImageId()));
        post.write(request);
        post.markEdited(now());
    }

    public void delete(long userId, long postId) {
        posts.delete(findMine(userId, postId));
    }

    public void setLiked(long userId, long postId, boolean liked) {
        var post = findVisible(postId, userId);
        if (liked) {
            if (posts.countLike(postId, userId) == 0) {
                posts.addLike(postId, userId);
                notifications.record(new NotificationEvent(post.getUserId(), userId, NotificationType.POST_LIKE, postId, null));
            }
        }
        else posts.removeLike(postId, userId);
    }

    @Transactional(readOnly = true)
    public List<PostCommentResponse> getComments(long postId, Long viewerId, CommentSort sort) {
        findVisible(postId, viewerId);
        var found = comments.findByPostIdOrderById(postId).stream().filter(comment -> comment.isVisibleTo(viewerId)).toList();
        var authors = users.findAuthors(found.stream().map(PostComment::getUserId).collect(Collectors.toSet()));
        var stats = likes.stats(CommentLikes.Kind.POST, found.stream().map(PostComment::getId).toList(), viewerId);
        Comparator<PostCommentResponse> order = sort == CommentSort.LIKES
            ? Comparator.comparingLong(PostCommentResponse::likeCount).reversed()
                .thenComparing(Comparator.comparingLong(PostCommentResponse::commentId).reversed())
            : Comparator.comparingLong(PostCommentResponse::commentId).reversed();
        return found.stream().map(comment -> toComment(comment, authors.get(comment.getUserId()),
            stats.getOrDefault(comment.getId(), CommentLikes.Stats.EMPTY))).sorted(order).toList();
    }

    public PostCommentResponse addComment(long userId, long postId, String text) {
        var post = findVisible(postId, userId);
        var comment = comments.save(new PostComment(postId, userId, text.strip(), now()));
        notifications.record(new NotificationEvent(post.getUserId(), userId, NotificationType.POST_COMMENT,
            comment.getId(), postId));
        return toComment(comment, users.findAuthors(List.of(userId)).get(userId), CommentLikes.Stats.EMPTY);
    }

    public PostCommentResponse editComment(long userId, long postId, long commentId, String text) {
        var comment = findMyComment(userId, postId, commentId);
        comment.edit(text.strip(), now());
        return toComment(comment, userId);
    }

    public void deleteComment(long userId, long postId, long commentId) {
        comments.delete(findMyComment(userId, postId, commentId));
    }

    public PostCommentResponse setCommentLiked(long userId, long postId, long commentId, boolean liked) {
        findVisible(postId, userId);
        var comment = comments.findByIdAndPostId(commentId, postId).filter(found -> found.isVisibleTo(userId))
            .orElseThrow(PostService::notFound);
        boolean created = likes.setLiked(CommentLikes.Kind.POST, commentId, userId, liked);
        if (created) notifications.record(new NotificationEvent(comment.getUserId(), userId,
            NotificationType.POST_COMMENT_LIKE, commentId, postId));
        return toComment(comment, userId);
    }

    private PostCommentResponse toComment(PostComment comment, long viewerId) {
        var stats = likes.stats(CommentLikes.Kind.POST, List.of(comment.getId()), viewerId)
            .getOrDefault(comment.getId(), CommentLikes.Stats.EMPTY);
        return toComment(comment, users.findAuthors(List.of(comment.getUserId())).get(comment.getUserId()), stats);
    }

    private static PostCommentResponse toComment(PostComment comment, com.crumbly.backend.user.AuthorResponse author,
                                                  CommentLikes.Stats stats) {
        return new PostCommentResponse(comment.getId(), author, toKoreaTime(comment.getCreatedAt()),
            comment.getEditedAt() != null, comment.isHidden(), comment.getText(), stats.count(), stats.liked());
    }

    static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "글을 찾을 수 없습니다.");
    }

    static OffsetDateTime toKoreaTime(LocalDateTime time) {
        return time.atZone(KOREA).toOffsetDateTime();
    }

    private static LocalDateTime now() {
        return LocalDateTime.now(KOREA);
    }

    private Post findVisible(long postId, Long viewerId) {
        return posts.findById(postId).filter(post -> post.isVisibleTo(viewerId)).orElseThrow(PostService::notFound);
    }

    /** 남의 글은 없는 글과 똑같이 404로 응답한다. */
    private Post findMine(long userId, long postId) {
        return posts.findById(postId).filter(post -> post.isWrittenBy(userId)).orElseThrow(PostService::notFound);
    }

    private PostComment findMyComment(long userId, long postId, long commentId) {
        return comments.findByIdAndPostId(commentId, postId)
            .filter(comment -> comment.isWrittenBy(userId))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "내 댓글을 찾을 수 없습니다."));
    }

    private void requireAttachable(long userId, Long courseId) {
        if (courseId != null && courses.findById(courseId)
                .filter(Course::isOpen).filter(course -> course.isOwnedBy(userId)).isEmpty()) {
            throw badRequest("내가 공개한 코스만 붙일 수 있습니다.");
        }
    }

    private static ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}
