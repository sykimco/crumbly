package com.crumbly.backend.course.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

/** 공개한 코스에 남긴 댓글 */
@Entity
@Table(name = "course_comment")
public class CourseComment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "course_id", nullable = false, updatable = false)
    private Long courseId;

    @Column(name = "user_id", nullable = false, updatable = false)
    private Long userId;

    @Column(name = "content", nullable = false, length = 300)
    private String text;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 고친 적이 없으면 null */
    @Column(name = "edited_at")
    private LocalDateTime editedAt;

    /** 관리자가 숨긴 시각. 숨기고 되돌리는 일은 moderation 패키지가 DB에서 바로 한다. */
    @Column(name = "hidden_at", insertable = false, updatable = false)
    private LocalDateTime hiddenAt;

    protected CourseComment() {
    }

    public CourseComment(long courseId, long userId, String text, LocalDateTime createdAt) {
        this.courseId = courseId;
        this.userId = userId;
        this.text = text;
        this.createdAt = createdAt;
    }

    public void edit(String text, LocalDateTime editedAt) {
        if (this.text.equals(text)) return;
        this.text = text;
        this.editedAt = editedAt;
    }

    public boolean isHidden() {
        return hiddenAt != null;
    }

    /** 숨긴 글은 쓴 사람만 볼 수 있다. 로그인하지 않았으면 viewerId가 null이다. */
    public boolean isVisibleTo(Long viewerId) {
        return !isHidden() || userId.equals(viewerId);
    }

    public boolean isWrittenBy(long userId) {
        return this.userId == userId;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getText() {
        return text;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getEditedAt() {
        return editedAt;
    }
}
