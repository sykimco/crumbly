package com.crumbly.backend.course.repository;

import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;
import com.crumbly.backend.course.entity.Transport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

public interface CourseRepository extends JpaRepository<Course, Long> {

    /**
     * 공개한 코스를 최근에 다녀온 순서로 찾는다. 조건이 null이면 거르지 않는다.
     * 동네를 stop.bakery.district로 바로 거르면 다른 동네의 빵집이 코스에서 빠지므로, 그 동네를 지나는지만 따로 묻는다.
     */
    @Query("""
        select course from Course course
        join fetch course.stops stop
        join fetch stop.bakery
        where course.isPublic
            and (:transport is null or course.transport = :transport)
            and (:district is null or exists (
                select 1 from CourseStop passed where passed.course = course and passed.bakery.district = :district))
        order by course.visitedOn desc, course.id desc, stop.visitOrder
        """)
    List<Course> findPublic(String district, Transport transport);

    /** 좋아요를 받은 공개 코스의 번호를 많이 받은 순서로 찾는다. 좋아요가 같으면 많이 본 코스, 최근 코스가 먼저다. */
    @Query(value = """
        select course.id from course
        join course_like on course_like.course_id = course.id
        where course.is_public
        group by course.id
        order by count(*) desc, course.view_count desc, course.visited_on desc, course.id desc
        limit :size
        """, nativeQuery = true)
    List<Long> findPopularIds(int size);

    @Query("""
        select course from Course course
        join fetch course.stops stop
        join fetch stop.bakery
        where course.id in :courseIds
        order by stop.visitOrder
        """)
    List<Course> findAllWithStops(Collection<Long> courseIds);

    /** 동네마다 지나는 공개 코스 수. 여러 동네를 지나는 코스는 동네마다 센다. */
    @Query("""
        select stop.bakery.district as name, count(distinct course.id) as total
        from Course course join course.stops stop
        where course.isPublic group by stop.bakery.district
        """)
    List<NamedCount> countPublicByDistrict();

    @Query("""
        select course.transport as transport, count(course.id) as total
        from Course course where course.isPublic group by course.transport
        """)
    List<TransportCount> countPublicByTransport();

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

    /** 공개한 코스이거나 내가 만든 코스. 로그인하지 않았으면 viewerId가 null이다. */
    default Optional<Course> findVisible(long courseId, Long viewerId) {
        return findById(courseId).filter(course -> course.isPublic() || course.isOwnedBy(viewerId));
    }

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

    interface NamedCount {
        String getName();

        Long getTotal();
    }

    interface TransportCount {
        Transport getTransport();

        Long getTotal();
    }

    interface CourseCount {
        Long getId();

        Long getTotal();
    }
}
