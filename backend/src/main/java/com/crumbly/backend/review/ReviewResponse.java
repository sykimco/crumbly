package com.crumbly.backend.review;

import com.crumbly.backend.user.AuthorResponse;

import java.time.LocalDate;
import java.util.List;

public record ReviewResponse(
    long reviewId,
    AuthorResponse author,
    int rating,
    List<String> kinds,
    List<String> traits,
    String text,
    LocalDate writtenOn,
    boolean edited
) {
}
