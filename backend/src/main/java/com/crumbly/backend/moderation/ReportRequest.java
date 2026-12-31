package com.crumbly.backend.moderation;

import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

/** @param detail 더 알려줄 내용. '그 밖의 이유'일 때만 꼭 적는다. */
public record ReportRequest(
    @NotNull ContentType type, @NotNull Long id, @NotNull Reason reason, @Size(max = 300) String detail
) {
    @AssertTrue(message = "그 밖의 이유는 내용을 적어야 합니다.")
    boolean isExplained() {
        return reason != Reason.OTHER || (detail != null && !detail.isBlank());
    }
}
