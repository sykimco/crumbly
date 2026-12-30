package com.crumbly.backend.bakery.client;

import java.util.List;
import java.util.Set;

/**
 * 끝까지 받은 대전의 영업 중인 빵집 목록.
 *
 * @param openIds  영업 중인 모든 빵집의 관리번호. 저장할 수 없는 곳도 들어 있다.
 * @param bakeries 주소와 좌표가 온전해서 저장할 수 있는 빵집
 */
public record PublicBakeryList(Set<String> openIds, List<PublicBakery> bakeries) {
}
