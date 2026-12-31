package com.crumbly.backend.bakery.client;

import java.util.Map;
import java.util.Optional;
import java.util.Set;

/**
 * 도로명주소에서 읽은 시·도와 시·군·구.
 *
 * @param region   짧은 시·도 이름. 예: 대전
 * @param district 시·군·구. 예: 중구, 수원시. 세종처럼 나누지 않는 곳은 빈 문자열
 */
public record KoreanAddress(String region, String district) {
    private static final String SEJONG = "세종";
    /** 2026년 7월에 광주광역시와 전라남도가 합쳐졌다. 예전 주소와 새 주소가 섞여 있어 둘 다 읽는다. */
    private static final String JEONNAM_GWANGJU = "전남광주통합특별시";
    private static final Set<String> GWANGJU_DISTRICTS = Set.of("동구", "서구", "남구", "북구", "광산구");

    private static final Map<String, String> REGIONS = Map.ofEntries(
        Map.entry("서울특별시", "서울"), Map.entry("부산광역시", "부산"), Map.entry("대구광역시", "대구"),
        Map.entry("인천광역시", "인천"), Map.entry("광주광역시", "광주"), Map.entry("대전광역시", "대전"),
        Map.entry("울산광역시", "울산"), Map.entry("세종특별자치시", SEJONG), Map.entry("경기도", "경기"),
        Map.entry("강원특별자치도", "강원"), Map.entry("강원도", "강원"), Map.entry("충청북도", "충북"),
        Map.entry("충청남도", "충남"), Map.entry("전북특별자치도", "전북"), Map.entry("전라북도", "전북"),
        Map.entry("전라남도", "전남"), Map.entry("경상북도", "경북"), Map.entry("경상남도", "경남"),
        Map.entry("제주특별자치도", "제주"));

    public static Optional<KoreanAddress> parse(String address) {
        String[] words = address.strip().split("\\s+");
        if (words.length < 2) return Optional.empty();

        String district = words[1];
        if (words[0].equals(JEONNAM_GWANGJU) && isDistrict(district)) {
            return Optional.of(new KoreanAddress(GWANGJU_DISTRICTS.contains(district) ? "광주" : "전남", district));
        }

        String region = REGIONS.get(words[0]);
        if (SEJONG.equals(region)) return Optional.of(new KoreanAddress(region, ""));
        return region != null && isDistrict(district)
            ? Optional.of(new KoreanAddress(region, district))
            : Optional.empty();
    }

    private static boolean isDistrict(String word) {
        return word.length() > 1 && word.matches(".*[시군구]");
    }
}
