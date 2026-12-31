package com.crumbly.backend.course.entity;

import com.crumbly.backend.bakery.entity.Bakery;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

/** 코스에 담긴 빵집 하나 */
@Entity
@Table(name = "course_bakery")
public class CourseStop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "course_id")
    private Course course;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "bakery_id")
    private Bakery bakery;

    /** 1부터 시작하는 방문 순서 */
    @Column(name = "visit_order", nullable = false)
    private int visitOrder;

    /** 다음 빵집까지의 이동수단. 마지막 빵집은 null이다. */
    @Enumerated(EnumType.STRING)
    @Column(name = "transportation_to_next", length = 20)
    @JdbcTypeCode(SqlTypes.VARCHAR)
    private Transport transportToNext;

    /** 다음 빵집까지의 예상 이동시간(분). 마지막 빵집은 null이다. */
    @Column(name = "travel_minutes_to_next")
    private Integer travelMinutesToNext;

    protected CourseStop() {
    }

    public CourseStop(Bakery bakery, Transport transportToNext) {
        this.bakery = bakery;
        this.transportToNext = transportToNext;
    }

    void place(Course course, int visitOrder) {
        this.course = course;
        this.visitOrder = visitOrder;
    }

    void travelToNext(Transport transport, Integer minutes) {
        this.transportToNext = transport;
        this.travelMinutesToNext = minutes;
    }

    public Course getCourse() {
        return course;
    }

    public Bakery getBakery() {
        return bakery;
    }

    public int getVisitOrder() {
        return visitOrder;
    }

    public Transport getTransportToNext() {
        return transportToNext;
    }

    public Integer getTravelMinutesToNext() {
        return travelMinutesToNext;
    }
}
