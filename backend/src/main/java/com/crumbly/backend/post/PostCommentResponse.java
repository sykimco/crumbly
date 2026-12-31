package com.crumbly.backend.post;

import com.crumbly.backend.user.AuthorResponse;

import java.time.OffsetDateTime;

public record PostCommentResponse(long commentId, AuthorResponse author, OffsetDateTime writtenAt, boolean edited, String text,
                                  long likeCount, boolean liked) {
}
