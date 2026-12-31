package com.crumbly.backend.review;

import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.user.UserService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.dao.DataIntegrityViolationException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.spy;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

class ReviewServiceTest {
    private static final long BAKERY = 1;
    private static final long REVIEW = 10;
    private static final long WRITER = 100;
    private static final long OTHER = 200;
    private static final ReviewRequest FIVE_STARS = new ReviewRequest(5, List.of("soft_bread"), List.of(), List.of(), "맛있어요", null);

    private final ReviewRepository reviews = mock(ReviewRepository.class);
    private final BakeryRepository bakeries = mock(BakeryRepository.class);
    private final ReviewService service =
        new ReviewService(reviews, mock(ReviewTagRepository.class), bakeries, mock(UserService.class));

    @BeforeEach
    void setUp() {
        when(bakeries.existsById(BAKERY)).thenReturn(true);
    }

    @Test
    void 없는_빵집에는_리뷰를_쓸_수_없다() {
        assertThatThrownBy(() -> service.add(WRITER, 999, FIVE_STARS)).hasMessageContaining("404");
        verify(reviews, never()).saveAndFlush(any());
    }

    @Test
    void 같은_빵집에_두_번_쓰면_409로_응답한다() {
        when(reviews.saveAndFlush(any())).thenThrow(new DataIntegrityViolationException("uk_review_user_bakery"));

        assertThatThrownBy(() -> service.add(WRITER, BAKERY, FIVE_STARS)).hasMessageContaining("409");
    }

    @Test
    void 남의_리뷰는_고치거나_지울_수_없다() {
        var review = new Review(WRITER, BAKERY, LocalDateTime.of(2026, 12, 31, 2, 0));
        review.write(1, List.of(), "처음 쓴 글", null, List.of(), List.of());
        when(reviews.findByIdAndBakeryId(REVIEW, BAKERY)).thenReturn(Optional.of(review));

        assertThatThrownBy(() -> service.edit(OTHER, BAKERY, REVIEW, FIVE_STARS)).hasMessageContaining("403");
        assertThatThrownBy(() -> service.delete(OTHER, BAKERY, REVIEW)).hasMessageContaining("403");
        assertThat(review.getRating()).isEqualTo(1);
        verify(reviews, never()).delete(any());
    }

    @Test
    void 가게의_좋은_점은_고칠_때_새로_고른_것으로_바뀌고_정해진_순서로_보인다() {
        var review = spy(new Review(WRITER, BAKERY, LocalDateTime.of(2026, 12, 31, 2, 0)));
        when(review.getId()).thenReturn(REVIEW);
        review.write(4, List.of(), "처음 쓴 글", null, List.of(), List.of(ShopPoint.CLEAN));
        when(reviews.findByIdAndBakeryId(REVIEW, BAKERY)).thenReturn(Optional.of(review));

        var edited = service.edit(WRITER, BAKERY, REVIEW,
            new ReviewRequest(5, List.of(), List.of(), List.of(ShopPoint.PARKING, ShopPoint.VARIETY), "다시 쓴 글", null));

        assertThat(edited.shopPoints()).containsExactly(ShopPoint.VARIETY, ShopPoint.PARKING);
    }
}
