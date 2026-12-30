package com.crumbly.backend.course.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** 여러 코스가 함께 쓰는 태그. 새 태그는 CourseTagRepository.addIfNew로 넣는다. */
@Entity
@Table(name = "course_tag")
public class CourseTag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    protected CourseTag() {
    }

    public String getName() {
        return name;
    }
}
