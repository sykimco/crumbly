package com.crumbly.backend.bakery.client;

import com.sun.net.httpserver.HttpServer;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.client.RestClient;
import tools.jackson.databind.json.JsonMapper;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.function.IntFunction;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class PublicBakeryClientTest {
    private static final String KEY = "a+b/c==";

    private final List<String> queries = new ArrayList<>();
    private HttpServer server;
    private IntFunction<String> responseOfPage;

    @BeforeEach
    void startServer() throws IOException {
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/1741000/bakeries/info", exchange -> {
            String query = exchange.getRequestURI().getRawQuery();
            queries.add(query);
            int page = Integer.parseInt(query.replaceAll(".*pageNo=(\\d+).*", "$1"));
            byte[] body = responseOfPage.apply(page).getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().add("Content-Type", "application/json");
            exchange.sendResponseHeaders(200, body.length);
            exchange.getResponseBody().write(body);
            exchange.close();
        });
        server.start();
    }

    @AfterEach
    void stopServer() {
        server.stop(0);
    }

    @Test
    void 모든_페이지를_받아_위도와_경도로_바꾼다() {
        responseOfPage = page -> response(101, page == 1
            ? IntStream.range(0, 100).mapToObj(index -> item("id-" + index)).collect(Collectors.joining(","))
            : item("id-100"));

        var result = client().fetchOpenBakeriesInDaejeon();

        assertThat(result.openIds()).hasSize(101);
        assertThat(result.bakeries()).hasSize(101);
        var bakery = result.bakeries().get(0);
        assertThat(bakery.name()).isEqualTo("성실한 빵집");
        assertThat(bakery.district()).isEqualTo("중구");
        assertThat(bakery.phoneNumber()).isNull();
        // pyproj로 같은 좌표를 바꾼 값
        assertThat(bakery.latitude()).isEqualByComparingTo("36.3262183");
        assertThat(bakery.longitude()).isEqualByComparingTo("127.4127850");
    }

    @Test
    void 대전의_영업_중인_곳만_요청하고_인증키를_올바르게_보낸다() {
        responseOfPage = page -> response(1, item("id-1"));

        client().fetchOpenBakeriesInDaejeon();

        assertThat(queries).hasSize(1);
        assertThat(queries.get(0)).contains("serviceKey=a%2Bb%2Fc%3D%3D");
        assertThat(URLDecoder.decode(queries.get(0), StandardCharsets.UTF_8))
            .contains("cond[SALS_STTS_CD::EQ]=01", "cond[ROAD_NM_ADDR::LIKE]=대전광역시");
    }

    @Test
    void 주소나_좌표가_온전하지_않은_곳은_저장_대상에서만_뺀다() {
        responseOfPage = page -> response(3, String.join(",",
            item("ok"),
            item("no-location").replace("237000.0", ""),
            item("other-city").replace("대전광역시 중구", "세종특별자치시 한누리대로")));

        var result = client().fetchOpenBakeriesInDaejeon();

        assertThat(result.openIds()).containsExactlyInAnyOrder("ok", "no-location", "other-city");
        assertThat(result.bakeries()).extracting(PublicBakery::publicDataId).containsExactly("ok");
    }

    @Test
    void 끝까지_받지_못하면_일부만_돌려주지_않는다() {
        responseOfPage = page -> response(150, page == 1 ? item("id-1") : "");

        assertThatThrownBy(() -> client().fetchOpenBakeriesInDaejeon())
            .isInstanceOf(IllegalStateException.class)
            .hasMessageContaining("끝까지 받지 못했습니다");
    }

    @Test
    void 필드_이름이_바뀌면_받은_이름을_알려준다() {
        responseOfPage = page -> response(1, "{\"관리번호\":\"1\"}");

        assertThatThrownBy(() -> client().fetchOpenBakeriesInDaejeon()).hasMessageContaining("[관리번호]");
    }

    @Test
    void 오류_메시지에_인증키를_남기지_않는다() {
        responseOfPage = page -> "<error>SERVICE_KEY_IS_NOT_REGISTERED_ERROR</error>";
        assertThatThrownBy(() -> client().fetchOpenBakeriesInDaejeon())
            .hasMessageContaining("JSON이 아닙니다").hasNoCause();

        server.stop(0);
        assertThatThrownBy(() -> client().fetchOpenBakeriesInDaejeon())
            .hasMessage("공공데이터 제과점 API 요청에 실패했습니다.").hasNoCause();
    }

    private PublicBakeryClient client() {
        String baseUrl = "http://127.0.0.1:" + server.getAddress().getPort();
        return new PublicBakeryClient(RestClient.builder(), new JsonMapper(), baseUrl, KEY);
    }

    private static String response(int total, String items) {
        return """
            {"response":{"header":{"resultCode":"0"},"body":{"items":{"item":[%s]},"totalCount":%d}}}
            """.formatted(items, total);
    }

    private static String item(String id) {
        return """
            {"MNG_NO":"%s","BPLC_NM":"성실한 빵집","ROAD_NM_ADDR":"대전광역시 중구 중앙로 1","TELNO":" ",
             "CRD_INFO_X":"237000.0","CRD_INFO_Y":"314000.0"}
            """.formatted(id);
    }
}
