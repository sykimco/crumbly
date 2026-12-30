package com.crumbly.backend.bakery.client;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Optional;

import org.locationtech.proj4j.CRSFactory;
import org.locationtech.proj4j.CoordinateTransform;
import org.locationtech.proj4j.CoordinateTransformFactory;
import org.locationtech.proj4j.ProjCoordinate;

/** 공공데이터의 중부원점 좌표(EPSG:5174)를 지도에서 쓰는 위도·경도로 바꾼다. */
final class PublicDataCoordinates {
    // EPSG:5174에 한국 측지계(Bessel)를 WGS84로 옮기는 변환값을 더한 정의
    private static final String KOREA_CENTRAL_BELT =
        "+proj=tmerc +lat_0=38 +lon_0=127.0028902777778 +k=1 +x_0=200000 +y_0=500000 +ellps=bessel"
            + " +towgs84=-145.907,505.034,685.756,-1.162,2.347,1.592,6.342 +units=m +no_defs";
    private static final String WGS84 = "+proj=longlat +datum=WGS84 +no_defs";

    private static final CoordinateTransform TO_WGS84 = createTransform();

    private PublicDataCoordinates() {
    }

    /** 좌표가 비었거나, 숫자가 아니거나, 대전을 벗어나면 비어 있는 값을 돌려준다. */
    static Optional<LatLng> toLatLng(String x, String y) {
        ProjCoordinate source;
        try {
            source = new ProjCoordinate(Double.parseDouble(x), Double.parseDouble(y));
        } catch (NumberFormatException exception) {
            return Optional.empty();
        }

        var result = TO_WGS84.transform(source, new ProjCoordinate());
        return isInDaejeon(result.y, result.x)
            ? Optional.of(new LatLng(round(result.y), round(result.x)))
            : Optional.empty();
    }

    // 대전 전체를 넉넉하게 감싸는 범위. 잘못 적힌 좌표를 걸러낸다.
    private static boolean isInDaejeon(double latitude, double longitude) {
        return latitude > 36.1 && latitude < 36.6 && longitude > 127.2 && longitude < 127.6;
    }

    private static BigDecimal round(double value) {
        return BigDecimal.valueOf(value).setScale(7, RoundingMode.HALF_UP);
    }

    private static CoordinateTransform createTransform() {
        var factory = new CRSFactory();
        return new CoordinateTransformFactory().createTransform(
            factory.createFromParameters("EPSG:5174", KOREA_CENTRAL_BELT),
            factory.createFromParameters("WGS84", WGS84));
    }

    record LatLng(BigDecimal latitude, BigDecimal longitude) {
    }
}
