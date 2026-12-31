package com.crumbly.backend.post;

import com.crumbly.backend.user.AuthorResponse;

import java.time.OffsetDateTime;

public record PostCommentResponse(long commentId, AuthorResponse author, OffsetDateTime writtenAt, boolean edited,
                                  /** 관리자가 숨겼는지. 숨긴 댓글은 쓴 사람에게만 준다. */
                                  boolean hidden, String text,
                                  long likeCount, boolean liked) {
}
