package com.crumbly.backend.course.repository;

import com.crumbly.backend.course.entity.CourseComment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CommentRepository extends JpaRepository<CourseComment, Long> {

    /** 먼저 쓴 댓글부터 */
    List<CourseComment> findByCourseIdOrderById(long courseId);

    Optional<CourseComment> findByIdAndCourseId(long commentId, long courseId);
}
