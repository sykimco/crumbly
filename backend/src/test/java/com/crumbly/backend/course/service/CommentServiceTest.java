package com.crumbly.backend.course.service;

import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.comment.CommentLikes;
import com.crumbly.backend.notification.NotificationSink;
import com.crumbly.backend.course.entity.CourseComment;
import com.crumbly.backend.course.repository.CommentRepository;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.user.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class CommentServiceTest {
    private static final long COURSE = 1;
    private static final long COMMENT = 10;
    private static final long WRITER = 100;
    private static final long OTHER = 200;

    private final CommentRepository comments = mock(CommentRepository.class);
    private final CourseRepository courses = mock(CourseRepository.class);
    private final CommentLikes likes = mock(CommentLikes.class);
    private final CommentService service = new CommentService(comments, courses, mock(UserService.class),
        likes, mock(NotificationSink.class));
    private final CourseComment comment =
        new CourseComment(COURSE, WRITER, "처음 쓴 글", LocalDateTime.of(2026, 12, 31, 2, 0));

    @Test
    void 볼_수_없는_코스에는_댓글을_쓸_수_없다() {
        when(courses.findVisible(COURSE, WRITER)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.add(WRITER, COURSE, "안녕하세요")).isInstanceOf(ResponseStatusException.class)
            .hasMessageContaining("404");
        verify(comments, never()).save(any());
    }

    @Test
    void 볼_수_없는_코스의_댓글에는_좋아요를_누를_수_없다() {
        when(courses.findVisible(COURSE, OTHER)).thenReturn(Optional.empty());
        assertThatThrownBy(() -> service.setLiked(OTHER, COURSE, COMMENT, true)).hasMessageContaining("404");
        verify(likes, never()).setLiked(any(), anyLong(), anyLong(), anyBoolean());
    }

    @Test
    void 남의_댓글은_고치거나_지울_수_없다() {
        when(courses.findVisible(COURSE, OTHER)).thenReturn(Optional.of(mock(Course.class)));
        when(comments.findByIdAndCourseId(COMMENT, COURSE)).thenReturn(Optional.of(comment));

        assertThatThrownBy(() -> service.edit(OTHER, COURSE, COMMENT, "바꿈")).hasMessageContaining("403");
        assertThatThrownBy(() -> service.delete(OTHER, COURSE, COMMENT)).hasMessageContaining("403");
        assertThat(comment.getText()).isEqualTo("처음 쓴 글");
        verify(comments, never()).delete(any());
    }

    @Test
    void 내용이_그대로면_고친_것으로_보지_않는다() {
        comment.edit("처음 쓴 글", LocalDateTime.now());
        assertThat(comment.getEditedAt()).isNull();

        comment.edit("고친 글", LocalDateTime.now());
        assertThat(comment.getEditedAt()).isNotNull();
    }
}
