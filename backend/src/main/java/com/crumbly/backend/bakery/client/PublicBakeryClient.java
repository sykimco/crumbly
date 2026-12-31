package com.crumbly.backend.bakery.client;

import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

import com.crumbly.backend.bakery.client.PublicBakeryList.SkipReason;
import com.crumbly.backend.bakery.client.PublicBakeryList.Skipped;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** 행정안전부 식품_제과점영업 조회서비스에서 전국의 영업 중인 빵집을 받는다. */
@Component
public class PublicBakeryClient {
    private static final int PAGE_SIZE = 100;
    /** 잘못된 전체 건수를 받아도 요청이 끝나게 하는 한도 */
    private static final int MAX_PAGES = 500;

    private final RestClient restClient;
    private final JsonMapper jsonMapper;
    private final String serviceKey;

    public PublicBakeryClient(
        RestClient.Builder builder,
        JsonMapper jsonMapper,
        @Value("${crumbly.bakery-api.base-url:https://apis.data.go.kr}") String baseUrl,
        @Value("${crumbly.bakery-api.service-key:}") String serviceKey
    ) {
        var requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(5));
        requestFactory.setReadTimeout(Duration.ofSeconds(10));

        this.restClient = builder.baseUrl(baseUrl).requestFactory(requestFactory).build();
        this.jsonMapper = jsonMapper;
        this.serviceKey = serviceKey;
    }

    public boolean isConfigured() {
        return !serviceKey.isBlank();
    }

    /**
     * 모든 페이지를 받는다. 하나라도 빠지면 영업 중인 빵집을 폐업으로 오해할 수 있으므로,
     * 끝까지 받지 못하면 일부만 돌려주지 않고 예외를 던진다.
     */
    public PublicBakeryList fetchOpenBakeries() {
        var items = new LinkedHashMap<String, JsonNode>();
        int received = 0;

        for (int page = 1; page <= MAX_PAGES; page++) {
            JsonNode body = fetchPage(page);
            int total = body.path("totalCount").asInt(-1);
            List<JsonNode> pageItems = readItems(body);
            if (total < 0) {
                throw new IllegalStateException("공공데이터 응답에 전체 건수가 없습니다.");
            }

            pageItems.forEach(item -> items.put(readId(item), item));
            received += pageItems.size();

            if (received >= total) {
                return toList(items);
            }
            if (pageItems.isEmpty()) break;
        }
        throw new IllegalStateException("공공데이터 빵집 목록을 끝까지 받지 못했습니다. 받은 건수: " + received);
    }

    private PublicBakeryList toList(Map<String, JsonNode> items) {
        var bakeries = new ArrayList<PublicBakery>();
        var skipped = new ArrayList<Skipped>();
        for (JsonNode item : items.values()) {
            toBakery(item).ifPresentOrElse(bakeries::add, () -> skipped.add(toSkipped(item)));
        }
        return new PublicBakeryList(Set.copyOf(items.keySet()), bakeries, skipped);
    }

    private JsonNode fetchPage(int page) {
        byte[] response;
        try {
            response = restClient.get()
                .uri(builder -> builder
                    .path("/1741000/bakeries/info")
                    .queryParam("serviceKey", "{key}")
                    .queryParam("pageNo", page)
                    .queryParam("numOfRows", PAGE_SIZE)
                    .queryParam("returnType", "json")
                    .queryParam("cond[SALS_STTS_CD::EQ]", "01")
                    .build(serviceKey))
                .retrieve()
                .body(byte[].class);
        } catch (RestClientException exception) {
            // 요청 URL에 인증키가 들어 있으므로 원본 예외를 그대로 노출하지 않는다.
            throw new IllegalStateException("공공데이터 제과점 API 요청에 실패했습니다.");
        }

        try {
            JsonNode root = jsonMapper.readTree(response == null ? new byte[0] : response);
            JsonNode body = root.path("response").path("body");
            return body.isMissingNode() ? root.path("body") : body;
        } catch (JacksonException exception) {
            throw new IllegalStateException("공공데이터 응답이 JSON이 아닙니다. 인증키와 활용신청 상태를 확인하세요.");
        }
    }

    // 결과가 한 건이면 배열이 아니라 객체 하나로, 없으면 빈 문자열로 오기도 한다.
    private List<JsonNode> readItems(JsonNode body) {
        JsonNode items = body.path("items");
        JsonNode item = items.isObject() && items.has("item") ? items.path("item") : items;
        if (item.isObject()) return List.of(item);

        var result = new ArrayList<JsonNode>();
        if (item.isArray()) item.forEach(result::add);
        return result;
    }

    private String readId(JsonNode item) {
        return readText(item, "MNG_NO").orElseThrow(() -> new IllegalStateException(
            "공공데이터 응답에 관리번호(MNG_NO)가 없습니다. 받은 필드: " + item.propertyNames()));
    }

    /** 이름, 시·도가 있는 주소, 좌표 가운데 하나라도 없으면 저장할 수 없는 빵집으로 본다. */
    private Optional<PublicBakery> toBakery(JsonNode item) {
        var name = readText(item, "BPLC_NM");
        var address = readText(item, "ROAD_NM_ADDR");
        var place = address.flatMap(KoreanAddress::parse);
        // 같은 자료라도 제공처에 따라 좌표 필드 이름이 다르다.
        var location = PublicDataCoordinates.toLatLng(
            readText(item, "CRD_INFO_X", "XCRD").orElse(""),
            readText(item, "CRD_INFO_Y", "YCRD").orElse(""));

        if (name.isEmpty() || place.isEmpty() || location.isEmpty()) return Optional.empty();

        return Optional.of(new PublicBakery(
            readId(item), name.get(), address.get(), place.get().region(), place.get().district(),
            readText(item, "TELNO").orElse(null),
            location.get().latitude(), location.get().longitude()));
    }

    private Skipped toSkipped(JsonNode item) {
        String name = readText(item, "BPLC_NM").orElse("");
        String address = readText(item, "ROAD_NM_ADDR").orElse("");
        var reason = name.isEmpty() ? SkipReason.NO_NAME
            : KoreanAddress.parse(address).isEmpty() ? SkipReason.NO_ADDRESS : SkipReason.NO_LOCATION;
        return new Skipped(readId(item), name, address, reason);
    }

    private static Optional<String> readText(JsonNode item, String... fieldNames) {
        for (String fieldName : fieldNames) {
            String value = item.path(fieldName).asString("").strip();
            if (!value.isEmpty()) return Optional.of(value);
        }
        return Optional.empty();
    }
}
