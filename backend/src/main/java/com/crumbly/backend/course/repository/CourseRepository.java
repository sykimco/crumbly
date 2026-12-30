package com.crumbly.backend.course.repository;

import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    /** 공개한 코스를 최근에 다녀온 순서로 찾는다. */
    @Query("""
        select course from Course course
        join fetch course.stops stop
        join fetch stop.bakery
        where course.isPublic
        order by course.visitedOn desc, course.id desc, stop.visitOrder
        """)
    List<Course> findPublic();

    @Query("""
        select course from Course course
        join fetch course.stops stop
        join fetch stop.bakery
        where course.userId = :userId
        order by course.id desc, stop.visitOrder
        """)
    List<Course> findByOwner(long userId);

    @Query("""
        select course from Course course
        join fetch course.stops stop
        join fetch stop.bakery
        where course.id = :courseId
        order by stop.visitOrder
        """)
    Optional<Course> findWithStops(long courseId);

    /** 공개한 한 줄. 코스를 공개하지 않은 사람의 것도 들어 있다. */
    @Query("""
        select stop from CourseStop stop
        join fetch stop.course course
        join fetch stop.bakery
        where course.isTipPublic and course.visitedOn is not null and stop.tip is not null
        order by course.visitedOn desc, course.id desc, stop.visitOrder
        """)
    List<CourseStop> findPublicTips();

    /** 만든 사람이 자기 코스를 볼 때는 세지 않는다. */
    @Modifying
    @Query("""
        update Course course set course.viewCount = course.viewCount + 1
        where course.id = :courseId and course.isPublic and (:viewerId is null or course.userId <> :viewerId)
        """)
    void addView(long courseId, Long viewerId);

    @Modifying
    @Query(value = """
        insert into course_like (user_id, course_id) values (:userId, :courseId)
        on duplicate key update course_id = course_id
        """, nativeQuery = true)
    void addLike(long userId, long courseId);

    @Modifying
    @Query(value = "delete from course_like where user_id = :userId and course_id = :courseId", nativeQuery = true)
    void removeLike(long userId, long courseId);

    @Query(value = "select course_id from course_like where user_id = :userId", nativeQuery = true)
    List<Long> findLikedCourseIds(long userId);

    @Query(value = """
        select course_id as id, count(*) as total from course_like
        where course_id in (:courseIds) group by course_id
        """, nativeQuery = true)
    List<CourseCount> countLikes(Collection<Long> courseIds);

    /** 코스를 가져간 사람 수. 한 사람이 여러 번 가져가도 한 명이고, 만든 사람은 세지 않는다. */
    @Query("""
        select source.id as id, count(distinct taken.userId) as total
        from Course taken join Course source on source.id = taken.sourceCourseId
        where source.id in :courseIds and taken.userId <> source.userId
        group by source.id
        """)
    List<CourseCount> countTakers(Collection<Long> courseIds);

    @Query(value = "select id, nickname from users where id in (:userIds)", nativeQuery = true)
    List<Nickname> findNicknames(Collection<Long> userIds);

    interface CourseCount {
        Long getId();

        Long getTotal();
    }

    interface Nickname {
        Long getId();

        String getNickname();
    }
}
