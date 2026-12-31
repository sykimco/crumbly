package com.crumbly.backend.review;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/** 여러 리뷰가 함께 쓰는 특징 태그. 새 태그는 ReviewTagRepository.addIfNew로 넣는다. */
@Entity
@Table(name = "review_tag")
public class ReviewTag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    protected ReviewTag() {
    }

    public String getName() {
        return name;
    }
}
