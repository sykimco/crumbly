package com.crumbly.backend.course;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.course.entity.Transport;

/**
 * 좌표만으로 구하는 예상 소요시간. 출발 시각과 교통 상황은 반영하지 않는다.
 *
 * <pre>
 * 이동시간(분) = 직선거리 × 우회계수 ÷ 속력 × 60 + 추가 시간
 * 총 소요시간  = 이동시간의 합 + 빵집 수 × 머무는 시간
 * </pre>
 *
 * 값은 처음 정한 기준이라, 실제 기록이 쌓이면 여기만 고친다.
 */
public final class TravelTimeEstimator {

    /** 빵집 한 곳에서 줄 서고 고르는 시간 */
    static final int STAY_MINUTES = 20;

    /** 직선거리를 길을 따라간 거리로 바꾸는 비율. TMAP으로 받은 대전 다섯 구간이 1.3~1.8배였다. */
    private static final double DETOUR_FACTOR = 1.5;
    private static final double EARTH_RADIUS_KM = 6371.0;

    private static final Speed WALK = new Speed(4, 0);
    /** 정류장까지 걷고 기다리는 12분을 더한다. */
    private static final Speed TRANSIT = new Speed(17, 12);
    /** 주차하고 걸어가는 7분을 더한다. */
    private static final Speed CAR = new Speed(25, 7);

    private TravelTimeEstimator() {
    }

    public static int minutesBetween(Bakery from, Bakery to, Transport transport) {
        return minutes(straightKm(
            from.getLatitude().doubleValue(), from.getLongitude().doubleValue(),
            to.getLatitude().doubleValue(), to.getLongitude().doubleValue()), transport);
    }

    public static int totalMinutes(int travelMinutes, int stopCount) {
        return travelMinutes + stopCount * STAY_MINUTES;
    }

    static int minutes(double straightKm, Transport transport) {
        double km = straightKm * DETOUR_FACTOR;
        double minutes = switch (transport) {
            case WALK -> WALK.minutesFor(km);
            // 가까운 곳은 버스를 기다리는 것보다 걷는 편이 빠르다.
            case TRANSIT -> Math.min(TRANSIT.minutesFor(km), WALK.minutesFor(km));
            case CAR -> CAR.minutesFor(km);
        };
        return (int) Math.ceil(minutes);
    }

    /** 두 좌표 사이의 직선거리(하버사인 공식) */
    static double straightKm(double latitude1, double longitude1, double latitude2, double longitude2) {
        double halfLatitude = Math.toRadians(latitude2 - latitude1) / 2;
        double halfLongitude = Math.toRadians(longitude2 - longitude1) / 2;
        double a = Math.pow(Math.sin(halfLatitude), 2)
            + Math.cos(Math.toRadians(latitude1)) * Math.cos(Math.toRadians(latitude2))
            * Math.pow(Math.sin(halfLongitude), 2);
        return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
    }

    private record Speed(double kmPerHour, int extraMinutes) {
        double minutesFor(double km) {
            return km / kmPerHour * 60 + extraMinutes;
        }
    }
}
