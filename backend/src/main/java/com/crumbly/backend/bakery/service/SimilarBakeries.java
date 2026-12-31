package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.repository.BakeryCorrections.Pair;

import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.BiPredicate;
import java.util.function.Function;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

/**
 * 같은 가게로 보이지만 확신할 수 없는 두 곳을 찾는다. 끝 번호만 다른 곳은 SplitBakeries가 이미 합쳤으므로,
 * 여기서 찾은 것은 관리자가 보고 정한다.
 */
final class SimilarBakeries {

    private static final Pattern NOT_LETTERS = Pattern.compile("[^\\p{L}\\p{N}]");
    private static final int MIN_NAME = 2;
    /** 이름이 같을 때 한 가게로 의심할 거리 */
    private static final double NEAR_METERS = 60;
    private static final double METERS_PER_DEGREE = 111_320;

    private SimilarBakeries() {
    }

    static List<Match> find(List<Shop> shops) {
        Map<Pair, Match> found = new LinkedHashMap<>();
        for (List<Shop> sameBuilding : groupBy(shops, Shop::building)) {
            compare(sameBuilding, SimilarBakeries::hasSimilarName, Clue.SAME_BUILDING, found);
        }
        for (List<Shop> sameName : groupBy(shops, Shop::plainName)) {
            compare(sameName, SimilarBakeries::isNear, Clue.SAME_NAME_NEARBY, found);
        }
        return List.copyOf(found.values());
    }

    private static Collection<List<Shop>> groupBy(List<Shop> shops, Function<Shop, String> key) {
        return shops.stream().filter(shop -> !key.apply(shop).isEmpty())
            .collect(Collectors.groupingBy(key, LinkedHashMap::new, Collectors.toList()))
            .values().stream().filter(group -> group.size() > 1).toList();
    }

    private static void compare(
            List<Shop> group, BiPredicate<Shop, Shop> similar, Clue clue, Map<Pair, Match> found
    ) {
        for (int i = 0; i < group.size(); i++) {
            for (int j = i + 1; j < group.size(); j++) {
                Shop one = group.get(i);
                Shop other = group.get(j);
                if (similar.test(one, other)) {
                    var pair = Pair.of(one.id(), other.id());
                    found.putIfAbsent(pair, new Match(pair, clue));
                }
            }
        }
    }

    /** 한쪽 이름이 다른 쪽에 통째로 들어 있는지. "버터하우스 둔산점"과 "버터 하우스 둔산" */
    private static boolean hasSimilarName(Shop one, Shop other) {
        String a = one.plainName();
        String b = other.plainName();
        return Math.min(a.length(), b.length()) >= MIN_NAME && (a.contains(b) || b.contains(a));
    }

    private static boolean isNear(Shop one, Shop other) {
        double north = (other.latitude() - one.latitude()) * METERS_PER_DEGREE;
        double east = (other.longitude() - one.longitude()) * METERS_PER_DEGREE * Math.cos(Math.toRadians(one.latitude()));
        return Math.hypot(north, east) <= NEAR_METERS;
    }

    record Shop(long id, String name, String address, double latitude, double longitude) {
        /** 층과 동을 뺀 건물 주소 */
        String building() {
            return address.split("[,(]", 2)[0].strip();
        }

        /** 띄어쓰기와 기호를 뺀 이름 */
        String plainName() {
            return NOT_LETTERS.matcher(name).replaceAll("").toLowerCase();
        }
    }

    enum Clue { SAME_BUILDING, SAME_NAME_NEARBY }

    record Match(Pair pair, Clue clue) {
    }
}
