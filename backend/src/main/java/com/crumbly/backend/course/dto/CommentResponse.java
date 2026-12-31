package com.crumbly.backend.course.dto;

import com.crumbly.backend.user.AuthorResponse;

import java.time.LocalDate;

public record CommentResponse(long commentId, AuthorResponse author, LocalDate writtenOn, boolean edited, String text,
                              long likeCount, boolean liked) {
}
