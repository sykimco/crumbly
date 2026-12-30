package com.crumbly.backend.course.repository;

import com.crumbly.backend.course.entity.CourseTag;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Collection;
import java.util.List;

public interface CourseTagRepository extends JpaRepository<CourseTag, Long> {

    List<CourseTag> findByNameIn(Collection<String> names);

    /** 두 사람이 같은 새 태그를 동시에 넣어도 하나만 남는다. */
    @Modifying
    @Query(value = "insert into course_tag (name) values (:name) on duplicate key update name = name", nativeQuery = true)
    void addIfNew(String name);
}
