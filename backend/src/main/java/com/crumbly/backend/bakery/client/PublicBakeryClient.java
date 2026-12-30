package com.crumbly.backend.bakery.client;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;

@Component
public class PublicBakeryClient {
    private final RestClient restClient;
    private final String serviceKey;

    public PublicBakeryClient(
        RestClient.Builder builder,
        @Value("${crumbly.bakery-api.service-key:}") String serviceKey
    ) {
        var requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(5));
        requestFactory.setReadTimeout(Duration.ofSeconds(10));

        this.restClient = builder
            .baseUrl("https://apis.data.go.kr")
            .requestFactory(requestFactory)
            .build();
        this.serviceKey = serviceKey;
    }

    public String fetchOpenBakeries(int page, int size) {
        if (page < 1 || size < 1 || size > 100) {
            throw new IllegalArgumentException("페이지는 1부터, 조회 건수는 1~100입니다.");
        }
        if (serviceKey.isBlank()) {
            throw new IllegalStateException("PUBLIC_BAKERY_API_KEY를 설정하세요.");
        }

        try {
            return restClient.get()
                .uri(builder -> builder
                    .path("/1741000/bakeries/info")
                    .queryParam("serviceKey", "{key}")
                    .queryParam("pageNo", page)
                    .queryParam("numOfRows", size)
                    .queryParam("returnType", "json")
                    .queryParam("cond[SALS_STTS_CD::EQ]", "01")
                    .build(serviceKey))
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .body(String.class);
        } catch (RestClientException exception) {
            // 요청 URL에 인증키가 들어 있으므로 원본 예외를 그대로 노출하지 않는다.
            throw new IllegalStateException("공공데이터 제과점 API 요청에 실패했습니다.");
        }
    }
}