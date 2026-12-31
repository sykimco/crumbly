package com.crumbly.backend.post;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/** 커뮤니티와 프로필에 보이는 글 */
@Entity
@Table(name = "user_post")
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, updatable = false)
    private Long userId;

    @Column(nullable = false, length = 50)
    private String title;

    /** 편집기(Tiptap)가 만든 서식 있는 글. JSON이다. */
    @Column(nullable = false, columnDefinition = "MEDIUMTEXT")
    private String content;

    /** 목록에 미리 보여주는 서식 없는 글 */
    @Column(name = "plain_text", nullable = false, columnDefinition = "TEXT")
    private String text;

    /** 대표 사진(content_image). 없으면 null */
    @Column(name = "cover_image_id")
    private Long coverImageId;

    /** 붙인 코스. 없으면 null */
    @Column(name = "course_id")
    private Long courseId;

    @ElementCollection
    @CollectionTable(name = "user_post_link", joinColumns = @JoinColumn(name = "post_id"))
    @OrderColumn(name = "link_order")
    @Column(name = "url", nullable = false, length = 500)
    @BatchSize(size = 100)
    private List<String> links = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 고친 적이 없으면 null */
    @Column(name = "edited_at")
    private LocalDateTime editedAt;

    /** 관리자가 숨긴 시각. 숨기고 되돌리는 일은 moderation 패키지가 DB에서 바로 한다. */
    @Column(name = "hidden_at", insertable = false, updatable = false)
    private LocalDateTime hiddenAt;

    protected Post() {
    }

    public Post(long userId, LocalDateTime createdAt) {
        this.userId = userId;
        this.createdAt = createdAt;
    }

    public void write(PostRequest request) {
        title = request.title().strip();
        content = request.content();
        text = request.text().strip();
        coverImageId = request.coverImageId();
        courseId = request.courseId();
        links.clear();
        links.addAll(request.links());
    }

    public void markEdited(LocalDateTime editedAt) {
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

    public String getTitle() {
        return title;
    }

    public String getContent() {
        return content;
    }

    public String getText() {
        return text;
    }

    public Long getCoverImageId() {
        return coverImageId;
    }

    public Long getCourseId() {
        return courseId;
    }

    public List<String> getLinks() {
        return links;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getEditedAt() {
        return editedAt;
    }
}
