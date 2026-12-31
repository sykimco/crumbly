package com.crumbly.backend.moderation;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** @param memo 관리자끼리만 보는 메모. 없어도 된다. */
public record HideRequest(@NotNull Reason reason, @Size(max = 300) String memo, boolean notifyAuthor) {
}
