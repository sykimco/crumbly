package com.crumbly.backend.route;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import tools.jackson.core.JacksonException;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.json.JsonMapper;

/** TMAP에서 두 곳 사이의 실제 길을 받는다. 도보와 자동차만 받을 수 있다. */
@Component
public class TmapClient {
    private static final String WALK_PATH = "/tmap/routes/pedestrian?version=1";
    private static final String CAR_PATH = "/tmap/routes?version=1";

    private final RestClient restClient;
    private final JsonMapper jsonMapper;
    private final String appKey;

    public TmapClient(
        RestClient.Builder builder,
        JsonMapper jsonMapper,
        @Value("${crumbly.tmap.base-url:https://apis.openapi.sk.com}") String baseUrl,
        @Value("${crumbly.tmap.app-key:}") String appKey
    ) {
        var requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(3));
        requestFactory.setReadTimeout(Duration.ofSeconds(5));

        this.restClient = builder.baseUrl(baseUrl).requestFactory(requestFactory).build();
        this.jsonMapper = jsonMapper;
        this.appKey = appKey;
    }

    public boolean isConfigured() {
        return !appKey.isBlank();
    }

    public List<Coordinate> findWalkingPath(Coordinate from, Coordinate to) {
        return findPath(WALK_PATH, from, to);
    }

    public List<Coordinate> findDrivingPath(Coordinate from, Coordinate to) {
        return findPath(CAR_PATH, from, to);
    }

    private List<Coordinate> findPath(String uri, Coordinate from, Coordinate to) {
        byte[] response;
        try {
            response = restClient.post()
                .uri(uri)
                .header("appKey", appKey)
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.APPLICATION_JSON)
                .body(jsonMapper.writeValueAsBytes(Map.of(
                    "startX", from.longitude(), "startY", from.latitude(),
                    "endX", to.longitude(), "endY", to.latitude(),
                    "startName", "start", "endName", "end",
                    "reqCoordType", "WGS84GEO", "resCoordType", "WGS84GEO")))
                .retrieve()
                .body(byte[].class);
        } catch (RestClientException exception) {
            throw new IllegalStateException("TMAP 경로 요청에 실패했습니다: " + exception.getMessage());
        }

        try {
            return readPath(jsonMapper.readTree(response == null ? new byte[0] : response));
        } catch (JacksonException exception) {
            throw new IllegalStateException("TMAP 응답이 JSON이 아닙니다.");
        }
    }

    /** 응답에는 갈림길(Point)과 길(LineString)이 섞여 있다. 길의 좌표만 차례로 잇는다. */
    private static List<Coordinate> readPath(JsonNode root) {
        var path = new ArrayList<Coordinate>();
        for (JsonNode feature : root.path("features")) {
            JsonNode geometry = feature.path("geometry");
            if (!geometry.path("type").asString("").equals("LineString")) continue;
            for (JsonNode point : geometry.path("coordinates")) {
                var coordinate = new Coordinate(point.path(1).asDouble(), point.path(0).asDouble());
                // 앞 길의 끝점과 다음 길의 시작점은 같은 자리다.
                if (path.isEmpty() || !path.get(path.size() - 1).equals(coordinate)) path.add(coordinate);
            }
        }
        return path;
    }
}
