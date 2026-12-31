package com.crumbly.backend.course.entity;

import com.crumbly.backend.course.TravelTimeEstimator;
import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.type.SqlTypes;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

/** 사용자가 등록한 빵지순례 코스. */
@Entity
@Table(name = "course")
public class Course {

    private static final int MIN_PUBLIC_STOPS = 2;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_id", nullable = false, updatable = false)
    private Long userId;

    @Column(nullable = false, length = 50)
    private String title;

    /** 서식을 뺀 글 */
    @Column(name = "description", columnDefinition = "TEXT")
    private String introduction;

    /** 편집기가 만든 서식 있는 글(JSON). 서식이 없던 때에 쓴 코스는 null이다. */
    @Column(columnDefinition = "MEDIUMTEXT")
    private String content;

    /** 대표 이동수단. 구간마다 따로 고르지 않으면 이 값을 쓴다. */
    @Enumerated(EnumType.STRING)
    @Column(name = "transportation", nullable = false, length = 20)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    private Transport transport;

    /** 이동시간과 머무는 시간을 더한 예상 총 소요시간(분) */
    @Column(name = "estimated_minutes", nullable = false)
    private int estimatedMinutes;

    /** 다른 사람의 코스를 가져왔을 때의 원본 */
    @Column(name = "source_course_id", updatable = false)
    private Long sourceCourseId;

    @Column(name = "visited_on")
    private LocalDate visitedOn;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "is_public", nullable = false)
    private boolean isPublic;

    /** 코스를 공개하지 않아도 빵집별 한 줄만 공개할 수 있다. */
    @Column(name = "is_tip_public", nullable = false)
    private boolean isTipPublic;

    // 조회 수는 CourseRepository가 DB에서 바로 올린다.
    @Column(name = "view_count", nullable = false, insertable = false, updatable = false)
    private int viewCount;

    /** 대표 사진(content_image). 없으면 null */
    @Column(name = "cover_image_id")
    private Long coverImageId;

    @OneToMany(mappedBy = "course", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("visitOrder")
    private List<CourseStop> stops = new ArrayList<>();

    @ManyToMany
    @JoinTable(name = "course_tag_map",
        joinColumns = @JoinColumn(name = "course_id"),
        inverseJoinColumns = @JoinColumn(name = "course_tag_id"))
    @OrderBy("id")
    @BatchSize(size = 100)
    private Set<CourseTag> tags = new LinkedHashSet<>();

    protected Course() {
    }

    public Course(long userId, Long sourceCourseId) {
        this.userId = userId;
        this.sourceCourseId = sourceCourseId;
    }

    public void describe(String title, Transport transport, Collection<CourseTag> tags) {
        this.title = title;
        this.transport = transport;
        this.tags.clear();
        this.tags.addAll(tags);
    }

    public void removeStops() {
        stops.clear();
    }

    /** 방문 순서대로 넣고, 구간마다 이동수단과 시간을 채운 뒤 총 소요시간을 다시 구한다. */
    public void addStops(List<CourseStop> ordered) {
        for (CourseStop stop : ordered) {
            stops.add(stop);
            stop.place(this, stops.size());
        }

        int travelMinutes = 0;
        for (int index = 0; index < stops.size(); index++) {
            CourseStop stop = stops.get(index);
            if (index == stops.size() - 1) {
                stop.travelToNext(null, null);
                continue;
            }
            Transport used = stop.getTransportToNext() == null ? transport : stop.getTransportToNext();
            int minutes = TravelTimeEstimator.minutesBetween(stop.getBakery(), stops.get(index + 1).getBakery(), used);
            stop.travelToNext(used, minutes);
            travelMinutes += minutes;
        }
        estimatedMinutes = TravelTimeEstimator.totalMinutes(travelMinutes, stops.size());
    }

    public void recordVisit(LocalDate visitedOn, boolean isPublic, boolean isTipPublic) {
        this.visitedOn = visitedOn;
        this.isPublic = isPublic;
        this.isTipPublic = isTipPublic;
    }

    public void setPublic(boolean isPublic) {
        this.isPublic = isPublic;
    }

    public void tell(String introduction, String content, Long coverImageId) {
        this.introduction = introduction;
        this.content = content;
        this.coverImageId = coverImageId;
    }

    /** 빵집이 두 곳 이상 있어야 공개할 수 있다. */
    public boolean canBePublic() {
        return stops.size() >= MIN_PUBLIC_STOPS;
    }

    public boolean isOwnedBy(Long userId) {
        return this.userId.equals(userId);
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

    public String getIntroduction() {
        return introduction;
    }

    public String getContent() {
        return content;
    }

    public Transport getTransport() {
        return transport;
    }

    public int getEstimatedMinutes() {
        return estimatedMinutes;
    }

    public Long getSourceCourseId() {
        return sourceCourseId;
    }

    public LocalDate getVisitedOn() {
        return visitedOn;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public boolean isPublic() {
        return isPublic;
    }

    public boolean isTipPublic() {
        return isTipPublic;
    }

    public int getViewCount() {
        return viewCount;
    }

    public Long getCoverImageId() {
        return coverImageId;
    }

    public List<CourseStop> getStops() {
        return stops;
    }

    public Set<CourseTag> getTags() {
        return tags;
    }
}
