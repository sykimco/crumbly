package com.crumbly.backend.post;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PostCommentRequest(@NotBlank @Size(max = 300) String text) {
}
