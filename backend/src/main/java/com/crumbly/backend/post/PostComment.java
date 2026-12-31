package com.crumbly.backend.post;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_post_comment")
public class PostComment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "post_id", nullable = false, updatable = false)
    private Long postId;

    @Column(name = "user_id", nullable = false, updatable = false)
    private Long userId;

    @Column(name = "content", nullable = false, length = 300)
    private String text;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "edited_at")
    private LocalDateTime editedAt;

    /** 관리자가 숨긴 시각. 숨기고 되돌리는 일은 moderation 패키지가 DB에서 바로 한다. */
    @Column(name = "hidden_at", insertable = false, updatable = false)
    private LocalDateTime hiddenAt;

    protected PostComment() {
    }

    public PostComment(long postId, long userId, String text, LocalDateTime createdAt) {
        this.postId = postId;
        this.userId = userId;
        this.text = text;
        this.createdAt = createdAt;
    }

    public void edit(String text, LocalDateTime editedAt) {
        // 바꾼 것이 없으면 '수정됨'을 붙이지 않는다.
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
