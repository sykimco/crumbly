package com.crumbly.backend.course.dto;

import com.crumbly.backend.course.entity.Transport;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record EstimateRequest(
    @NotNull Transport transport,
    @NotNull @Size(min = 1, max = 20) List<@NotNull @Valid StopRequest> stops
) {
}
