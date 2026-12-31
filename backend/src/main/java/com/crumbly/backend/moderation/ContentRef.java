package com.crumbly.backend.moderation;

/** 글 하나를 가리킨다. 번호는 종류마다 따로 매기므로 늘 함께 쓴다. */
public record ContentRef(ContentType type, long id) {
}
