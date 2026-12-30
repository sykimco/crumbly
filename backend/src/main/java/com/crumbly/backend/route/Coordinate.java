package com.crumbly.backend.route;

import com.crumbly.backend.bakery.entity.Bakery;

public record Coordinate(double latitude, double longitude) {
    static Coordinate of(Bakery bakery) {
        return new Coordinate(bakery.getLatitude().doubleValue(), bakery.getLongitude().doubleValue());
    }
}
