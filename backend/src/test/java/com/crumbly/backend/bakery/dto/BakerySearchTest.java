package com.crumbly.backend.bakery.dto;

import org.junit.jupiter.api.Test;

import static org.assertj.core.api.Assertions.assertThat;

class BakerySearchTest {

    @Test
    void 띄어_쓴_낱말_사이에는_무엇이_와도_맞는다() {
        assertThat(search("  대전  성심당 ").keywordPattern()).isEqualTo("%대전%성심당%");
    }

    @Test
    void LIKE에서_뜻이_있는_글자는_글자_그대로_찾는다() {
        assertThat(search("100% 밀_밭!").keywordPattern()).isEqualTo("%100!%%밀!_밭!!%");
    }

    @Test
    void 빈_검색어는_보지_않는다() {
        assertThat(search("  ").keywordPattern()).isNull();
    }

    private static BakerySearch search(String keyword) {
        return new BakerySearch(null, keyword, null, false);
    }
}
