package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;

import java.util.ArrayList;
import java.util.Collection;
import java.util.Comparator;
import java.util.List;
import java.util.function.Predicate;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

/**
 * 한 매장이 여러 번 영업신고한 것을 찾아 하나로 묶는다. 공공데이터는 매장이 아니라 영업신고마다 한 줄이라서,
 * 성심당 대전역점이 "성심당 대전역점1"부터 4까지 네 곳으로 들어온다.
 */
final class SplitBakeries {

    private static final Pattern LAST_NUMBER = Pattern.compile("\\s*\\d+$");
    /** 주소가 달라도 같은 매장으로 볼 거리. 성심당 대전역점1과 3이 194m 떨어져 있다. */
    private static final double NEAR_METERS = 200;
    private static final double METERS_PER_DEGREE = 111_320;

    private SplitBakeries() {
    }

    /**
     * @param bakery       대표로 남길 빵집. 묶였으면 이름 끝의 숫자를 뺀다.
     * @param duplicateIds 대표에 합칠 나머지의 관리번호
     */
    record Shop(PublicBakery bakery, List<String> duplicateIds) {
    }

    /** isSaved는 이미 저장해서 보여주고 있는 관리번호인지 알려준다. 그런 곳을 대표로 골라 리뷰와 코스의 연결을 지킨다. */
    static List<Shop> group(Collection<PublicBakery> bakeries, Predicate<String> isSaved) {
        var sameNames = bakeries.stream()
            .collect(Collectors.groupingBy(bakery -> bakery.region() + baseName(bakery).replaceAll("\\s", "")));
        return sameNames.values().stream()
            .flatMap(candidates -> connect(candidates).stream())
            .map(members -> toShop(members, isSaved))
            .toList();
    }

    /** 1과 2, 2와 3이 같은 매장이면 1과 3도 같은 매장으로 본다. */
    private static List<List<PublicBakery>> connect(List<PublicBakery> candidates) {
        var shops = new ArrayList<List<PublicBakery>>();
        for (PublicBakery bakery : candidates) {
            var joined = new ArrayList<>(List.of(bakery));
            shops.removeIf(shop -> {
                boolean same = shop.stream().anyMatch(other -> isSameShop(bakery, other));
                if (same) joined.addAll(shop);
                return same;
            });
            shops.add(joined);
        }
        return shops;
    }

    /** 숫자를 뺀 이름이 같은 두 곳이 한 매장인지. 이름이 흔할 수 있어서, 주소가 다르면 둘 다 번호가 붙은 때만 가까운 거리를 본다. */
    private static boolean isSameShop(PublicBakery one, PublicBakery other) {
        if (building(one).equals(building(other))) return true;
        return isNumbered(one) && isNumbered(other) && metersBetween(one, other) <= NEAR_METERS;
    }

    private static Shop toShop(List<PublicBakery> members, Predicate<String> isSaved) {
        var sorted = members.stream().sorted(
            Comparator.comparing((PublicBakery bakery) -> !isSaved.test(bakery.publicDataId()))
                .thenComparing(PublicBakery::name).thenComparing(PublicBakery::publicDataId)).toList();
        var main = sorted.get(0);
        // "브레드05"가 두 번 신고된 것처럼 이름이 모두 같으면 숫자도 이름의 일부다.
        boolean sameName = members.stream().map(PublicBakery::name).distinct().count() == 1;
        return new Shop(
            sameName ? main : main.withName(baseName(main)),
            sorted.stream().skip(1).map(PublicBakery::publicDataId).toList());
    }

    private static boolean isNumbered(PublicBakery bakery) {
        return !baseName(bakery).equals(bakery.name());
    }

    private static String baseName(PublicBakery bakery) {
        String base = LAST_NUMBER.matcher(bakery.name()).replaceFirst("");
        return base.isEmpty() ? bakery.name() : base;
    }

    /** "대전광역시 동구 중앙로 215, 2층 (정동)"에서 층과 동을 뺀 건물 주소 */
    private static String building(PublicBakery bakery) {
        return bakery.address().split("[,(]", 2)[0].strip();
    }

    private static double metersBetween(PublicBakery one, PublicBakery other) {
        double latitude = one.latitude().doubleValue();
        double north = (other.latitude().doubleValue() - latitude) * METERS_PER_DEGREE;
        double east = (other.longitude().doubleValue() - one.longitude().doubleValue())
            * METERS_PER_DEGREE * Math.cos(Math.toRadians(latitude));
        return Math.hypot(north, east);
    }
}
