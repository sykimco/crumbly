package com.crumbly.backend.review;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collection;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.Set;

/** 빵집에 남긴 리뷰. 한 사람이 빵집마다 하나만 쓴다. */
@Entity
@Table(name = "review")
public class Review {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, updatable = false)
    private Long userId;

    @Column(name = "bakery_id", nullable = false, updatable = false)
    private Long bakeryId;

    @Column(nullable = false, precision = 2, scale = 1)
    private BigDecimal rating;

    /** 먹은 빵 종류. 고르지 않았으면 비어 있다. */
    @ElementCollection
    @CollectionTable(name = "review_bread_kind", joinColumns = @JoinColumn(name = "review_id"))
    @Column(name = "kind", nullable = false, length = 20)
    @BatchSize(size = 100)
    private Set<String> kinds = new HashSet<>();

    @Column(name = "review_content", nullable = false, columnDefinition = "TEXT")
    private String text;

    /** 기다린 시간(분). 적지 않았으면 null */
    @Column(name = "wait_minutes")
    private Integer waitMinutes;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 고친 적이 없으면 null */
    @Column(name = "edited_at")
    private LocalDateTime editedAt;

    @ManyToMany
    @JoinTable(name = "review_tag_map",
        joinColumns = @JoinColumn(name = "review_id"),
        inverseJoinColumns = @JoinColumn(name = "review_tag_id"))
    @OrderBy("id")
    @BatchSize(size = 100)
    private Set<ReviewTag> traits = new LinkedHashSet<>();

    /** 가게의 좋은 점. 고르지 않았으면 비어 있다. */
    @ElementCollection
    @CollectionTable(name = "review_shop_point", joinColumns = @JoinColumn(name = "review_id"))
    @Column(name = "point", nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    @BatchSize(size = 100)
    private Set<ShopPoint> shopPoints = new HashSet<>();

    /** 관리자가 숨긴 시각. 숨기고 되돌리는 일은 moderation 패키지가 DB에서 바로 한다. */
    @Column(name = "hidden_at", insertable = false, updatable = false)
    private LocalDateTime hiddenAt;

    protected Review() {
    }

    public Review(long userId, long bakeryId, LocalDateTime createdAt) {
        this.userId = userId;
        this.bakeryId = bakeryId;
        this.createdAt = createdAt;
    }

    public void write(
            int rating, Collection<String> kinds, String text, Integer waitMinutes,
            Collection<ReviewTag> traits, Collection<ShopPoint> shopPoints
    ) {
        this.rating = BigDecimal.valueOf(rating);
        this.kinds.clear();
        this.kinds.addAll(kinds);
        this.text = text;
        this.waitMinutes = waitMinutes;
        this.traits.clear();
        this.traits.addAll(traits);
        this.shopPoints.clear();
        this.shopPoints.addAll(shopPoints);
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

    public int getRating() {
        return rating.intValue();
    }

    public Set<String> getKinds() {
        return kinds;
    }

    public String getText() {
        return text;
    }

    public Integer getWaitMinutes() {
        return waitMinutes;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getEditedAt() {
        return editedAt;
    }

    public Set<ReviewTag> getTraits() {
        return traits;
    }

    public Set<ShopPoint> getShopPoints() {
        return shopPoints;
    }
}
