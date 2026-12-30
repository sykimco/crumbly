package com.crumbly.backend.route;

import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class TmapClientTest {
    private static final String KEY = "secret-key";
    private static final Coordinate FROM = new Coordinate(36.3271, 127.4275);
    private static final Coordinate TO = new Coordinate(36.332, 127.44);

    private final List<String> requests = new ArrayList<>();
    private HttpServer server;
    private int status = 200;
    private String response = """
        {"type":"FeatureCollection","features":[
          {"geometry":{"type":"Point","coordinates":[127.4275,36.3271]},"properties":{"totalDistance":1620,"totalTime":1400}},
          {"geometry":{"type":"LineString","coordinates":[[127.4275,36.3271],[127.43,36.328]]}},
          {"geometry":{"type":"Point","coordinates":[127.43,36.328]}},
          {"geometry":{"type":"LineString","coordinates":[[127.43,36.328],[127.44,36.332]]}}
        ]}""";

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/", exchange -> {
            String body = new String(exchange.getRequestBody().readAllBytes(), StandardCharsets.UTF_8);
            requests.add(exchange.getRequestURI() + " " + exchange.getRequestHeaders().getFirst("appKey") + " " + body);
            byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(status, bytes.length);
            exchange.getResponseBody().write(bytes);
            exchange.close();
        });
        server.start();
    }

    @AfterEach
    void stopServer() {
        server.stop(0);
    }

    @Test
    void 길의_좌표만_위도와_경도로_바꿔_겹치지_않게_잇는다() {
        assertThat(client().findWalkingPath(FROM, TO)).containsExactly(FROM, new Coordinate(36.328, 127.43), TO);
    }

    @Test
    void 이동수단에_맞는_주소로_경도를_X에_담아_보낸다() {
        client().findWalkingPath(FROM, TO);
        client().findDrivingPath(FROM, TO);

        assertThat(requests.get(0)).startsWith("/tmap/routes/pedestrian?version=1 " + KEY).contains("\"startX\":127.4275");
        assertThat(requests.get(1)).startsWith("/tmap/routes?version=1 " + KEY).contains("\"endY\":36.332");
    }

    @Test
    void 실패하면_키를_남기지_않고_알린다() {
        status = 429;
        assertThatThrownBy(() -> client().findWalkingPath(FROM, TO))
            .isInstanceOf(IllegalStateException.class).hasMessageContaining("429")
            .hasMessageNotContaining(KEY).hasNoCause();

        status = 200;
        response = "<html>";
        assertThatThrownBy(() -> client().findWalkingPath(FROM, TO)).hasMessageContaining("JSON이 아닙니다");
    }

    private TmapClient client() {
        return new TmapClient(RestClient.builder(), new JsonMapper(), "http://127.0.0.1:" + server.getAddress().getPort(), KEY);
    }
}
