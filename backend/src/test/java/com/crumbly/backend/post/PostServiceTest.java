package com.crumbly.backend.post;

import com.crumbly.backend.content.ContentImageService;
import com.crumbly.backend.comment.CommentLikes;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.content.RichContent;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.user.UserService;
import org.junit.jupiter.api.Test;
import tools.jackson.databind.json.JsonMapper;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class PostServiceTest {
    private static final long POST = 10;
    private static final long WRITER = 100;
    private static final long OTHER = 200;
    private static final String DOCUMENT = "{\"type\":\"doc\",\"content\":[]}";

    private final PostRepository posts = mock(PostRepository.class);
    private final PostCommentRepository comments = mock(PostCommentRepository.class);
    private final CourseRepository courses = mock(CourseRepository.class);
    private final ContentImageService images = mock(ContentImageService.class);
    private final PostService service =
        new PostService(posts, comments, courses, mock(UserService.class), images, new RichContent(new JsonMapper()),
            mock(CommentLikes.class), mock(NotificationSink.class));

    @Test
    void 자기_글에도_좋아요를_저장한다() {
        when(posts.findById(POST)).thenReturn(Optional.of(new Post(WRITER, LocalDateTime.now())));
        when(posts.countLike(POST, WRITER)).thenReturn(0L);

        service.setLiked(WRITER, POST, true);

        verify(posts).addLike(POST, WRITER);
    }

    @Test
    void 남의_글은_고치거나_지울_수_없다() {
        when(posts.findById(POST)).thenReturn(Optional.of(new Post(WRITER, LocalDateTime.now())));

        assertThatThrownBy(() -> service.edit(OTHER, POST, request(DOCUMENT, null))).hasMessageContaining("404");
        assertThatThrownBy(() -> service.delete(OTHER, POST)).hasMessageContaining("404");
        verify(posts, never()).delete(any());
    }

    @Test
    void 남의_댓글은_고칠_수_없다() {
        var comment = new PostComment(POST, WRITER, "맛있겠다", LocalDateTime.now());
        when(comments.findByIdAndPostId(1, POST)).thenReturn(Optional.of(comment));

        assertThatThrownBy(() -> service.editComment(OTHER, POST, 1, "바꾼 글")).hasMessageContaining("404");
        assertThat(comment.getText()).isEqualTo("맛있겠다");
    }

    @Test
    void 글이_바뀐_댓글만_고친_것으로_남긴다() {
        var comment = new PostComment(POST, WRITER, "맛있겠다", LocalDateTime.now());

        comment.edit("맛있겠다", LocalDateTime.now());
        assertThat(comment.getEditedAt()).isNull();

        comment.edit("정말 맛있겠다", LocalDateTime.now());
        assertThat(comment.getEditedAt()).isNotNull();
    }

    @Test
    void 남의_댓글은_지울_수_없다() {
        when(comments.findByIdAndPostId(1, POST))
            .thenReturn(Optional.of(new PostComment(POST, WRITER, "맛있겠다", LocalDateTime.now())));

        assertThatThrownBy(() -> service.deleteComment(OTHER, POST, 1)).hasMessageContaining("404");
        verify(comments, never()).delete(any());
    }

    @Test
    void 편집기가_만든_글이_아니면_받지_않는다() {
        for (String content : List.of("<p>글</p>", "[]", "{\"type\":\"script\"}")) {
            assertThatThrownBy(() -> service.add(WRITER, request(content, null))).hasMessageContaining("400");
        }
        verify(posts, never()).save(any());
    }

    @Test
    void 남의_코스나_공개하지_않은_코스는_붙일_수_없다() {
        when(courses.findById(1L)).thenReturn(Optional.of(publicCourse(OTHER)));
        when(courses.findById(2L)).thenReturn(Optional.of(new Course(WRITER, null)));

        assertThatThrownBy(() -> service.add(WRITER, request(DOCUMENT, 1L))).hasMessageContaining("400");
        assertThatThrownBy(() -> service.add(WRITER, request(DOCUMENT, 2L))).hasMessageContaining("400");
    }

    @Test
    void 붙인_코스가_비공개로_바뀌어도_글은_고칠_수_있다() {
        var post = new Post(WRITER, LocalDateTime.now());
        post.write(request(DOCUMENT, 2L));
        when(posts.findById(POST)).thenReturn(Optional.of(post));

        service.edit(WRITER, POST, request(DOCUMENT, 2L));

        assertThat(post.getEditedAt()).isNotNull();
    }

    @Test
    void 대표_사진과_본문_깊은_곳의_사진을_모두_글에_붙인다() {
        when(posts.findById(POST)).thenReturn(Optional.of(new Post(WRITER, LocalDateTime.now())));
        String content = """
            {"type":"doc","content":[
              {"type":"photo","attrs":{"imageId":1}},
              {"type":"blockquote","content":[{"type":"photo","attrs":{"imageId":2}}]}]}
            """;

        service.edit(WRITER, POST, request(content, null));

        verify(images).attachToPost(WRITER, POST, Set.of(1L, 2L, 7L));
    }

    @Test
    void 사진을_너무_많이_넣을_수_없다() {
        String photos = IntStream.rangeClosed(1, 31)
            .mapToObj("{\"type\":\"photo\",\"attrs\":{\"imageId\":%d}}"::formatted).collect(Collectors.joining(","));

        assertThatThrownBy(() -> service.add(WRITER, request("{\"type\":\"doc\",\"content\":[" + photos + "]}", null)))
            .hasMessageContaining("400");
        verify(posts, never()).save(any());
    }

    private static PostRequest request(String content, Long courseId) {
        return new PostRequest("제목", content, "글", 7L, courseId, List.of());
    }

    private static Course publicCourse(long ownerId) {
        var course = new Course(ownerId, null);
        course.setPublic(true);
        return course;
    }
}
