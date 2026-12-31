package com.crumbly.backend.bakery.service;

import com.crumbly.backend.bakery.client.PublicBakery;
import com.crumbly.backend.bakery.client.PublicBakeryList;
import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryCorrections;
import com.crumbly.backend.bakery.repository.BakeryMergeRepository;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class BakerySyncServiceTest {
    private final BakeryRepository repository = mock(BakeryRepository.class);
    private final BakerySyncService service = new BakerySyncService(repository, mock(BakeryMergeRepository.class),
        mock(BakeryCorrections.class));

    @Test
    void 새로_연_빵집을_추가한다() {
        givenSaved();

        var result = service.sync(list(source("1", "새 빵집")));

        var saved = ArgumentCaptor.forClass(Bakery.class);
        verify(repository).save(saved.capture());
        assertThat(saved.getValue().getPublicDataId()).isEqualTo("1");
        assertThat(saved.getValue().getName()).isEqualTo("새 빵집");
        assertThat(result.added()).isEqualTo(1);
    }

    @Test
    void 이미_있는_빵집은_다시_추가하지_않고_갱신한다() {
        var bakery = new Bakery(source("1", "옛 이름"), false);
        givenSaved(bakery);

        service.sync(list(source("1", "새 이름")));

        verify(repository, never()).save(any());
        assertThat(bakery.getName()).isEqualTo("새 이름");
        assertThat(bakery.isClosed()).isFalse();
    }

    @Test
    void 목록에서_사라진_빵집은_지우지_않고_폐업으로_표시한다() {
        var bakery = new Bakery(source("1", "문 닫은 빵집"), false);
        givenSaved(bakery);

        var result = service.sync(list(source("2", "다른 빵집")));

        assertThat(bakery.isClosed()).isTrue();
        assertThat(result.closed()).isEqualTo(1);
        verify(repository, never()).delete(any());
    }

    @Test
    void 다시_연_빵집은_영업_중으로_되돌린다() {
        var bakery = new Bakery(source("1", "다시 연 빵집"), false);
        bakery.close(LocalDateTime.now());
        givenSaved(bakery);

        service.sync(list(source("1", "다시 연 빵집")));

        assertThat(bakery.isClosed()).isFalse();
    }

    @Test
    void 좌표를_잃은_빵집은_영업_중이면_폐업으로_표시하지_않는다() {
        var bakery = new Bakery(source("1", "좌표 없는 빵집"), false);
        givenSaved(bakery);

        var result = service.sync(new PublicBakeryList(Set.of("1"), List.of(), List.of()));

        assertThat(bakery.isClosed()).isFalse();
        assertThat(result.skipped()).isEqualTo(1);
    }

    @Test
    void 빈_목록을_받으면_아무것도_바꾸지_않는다() {
        assertThatThrownBy(() -> service.sync(new PublicBakeryList(Set.of(), List.of(), List.of())))
            .isInstanceOf(IllegalStateException.class);
        verify(repository, never()).findByPublicDataIdIsNotNull();
    }

    @Test
    void 프랜차이즈를_표시한다() {
        givenSaved();

        service.sync(list(source("1", "파리바게뜨 대전시청점")));

        var saved = ArgumentCaptor.forClass(Bakery.class);
        verify(repository).save(saved.capture());
        assertThat(saved.getValue()).extracting("franchise").isEqualTo(true);
    }

    private void givenSaved(Bakery... bakeries) {
        when(repository.findByPublicDataIdIsNotNull()).thenReturn(List.of(bakeries));
    }

    private static PublicBakeryList list(PublicBakery bakery) {
        return new PublicBakeryList(Set.of(bakery.publicDataId()), List.of(bakery), List.of());
    }

    private static PublicBakery source(String id, String name) {
        return new PublicBakery(id, name, "대전광역시 중구 중앙로 1", "대전", "중구", null,
            new BigDecimal("36.3271000"), new BigDecimal("127.4275000"));
    }
}
