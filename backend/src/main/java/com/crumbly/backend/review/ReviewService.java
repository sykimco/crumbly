package com.crumbly.backend.review;

import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.common.BreadKind;
import com.crumbly.backend.user.AuthorResponse;
import com.crumbly.backend.user.UserService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.Arrays;
import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

/** 빵집 리뷰*/
@Service
@Transactional
public class ReviewService {

    private static final ZoneId KOREA = ZoneId.of("Asia/Seoul");

    private final ReviewRepository reviews;
    private final ReviewTagRepository tags;
    private final BakeryRepository bakeries;
    private final UserService users;

    public ReviewService(
            ReviewRepository reviews, ReviewTagRepository tags, BakeryRepository bakeries, UserService users
    ) {
        this.reviews = reviews;
        this.tags = tags;
        this.bakeries = bakeries;
        this.users = users;
    }

    /** 로그인하지 않았으면 viewerId가 null이다. */
    @Transactional(readOnly = true)
    public List<ReviewResponse> getReviews(long bakeryId, Long viewerId) {
        requireBakery(bakeryId);
        List<Review> found = reviews.findByBakeryIdOrderByIdDesc(bakeryId).stream()
            .filter(review -> review.isVisibleTo(viewerId)).toList();
        var authors = users.findAuthors(found.stream().map(Review::getUserId).collect(Collectors.toSet()));
        return found.stream().map(review -> toResponse(review, authors)).toList();
    }

    /** 이미 쓴 빵집이면 409로 응답한다. 거의 동시에 두 번 보내도 DB의 제약이 하나만 남긴다. */
    public ReviewResponse add(long userId, long bakeryId, ReviewRequest request) {
        requireBakery(bakeryId);
        var review = new Review(userId, bakeryId, now());
        write(review, request);
        try {
            return toResponse(reviews.saveAndFlush(review));
        } catch (DataIntegrityViolationException exception) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 리뷰를 쓴 빵집입니다.", exception);
        }
    }

    public ReviewResponse edit(long userId, long bakeryId, long reviewId, ReviewRequest request) {
        var review = findMine(userId, bakeryId, reviewId);
        write(review, request);
        review.markEdited(now());
        return toResponse(review);
    }

    public void delete(long userId, long bakeryId, long reviewId) {
        reviews.delete(findMine(userId, bakeryId, reviewId));
    }

    private void write(Review review, ReviewRequest request) {
        review.write(
            request.rating(), request.kinds(), request.text().strip(), request.waitMinutes(),
            findOrCreateTags(request.traits()), request.shopPoints());
    }

    private List<ReviewTag> findOrCreateTags(Collection<String> names) {
        if (names.isEmpty()) return List.of();
        names.forEach(tags::addIfNew);
        return tags.findByNameIn(names);
    }

    private void requireBakery(long bakeryId) {
        if (!bakeries.existsById(bakeryId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "빵집을 찾을 수 없습니다.");
        }
    }

    private Review findMine(long userId, long bakeryId, long reviewId) {
        var review = reviews.findByIdAndBakeryId(reviewId, bakeryId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "리뷰를 찾을 수 없습니다."));
        if (!review.isWrittenBy(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "내가 쓴 리뷰가 아닙니다.");
        }
        return review;
    }

    private ReviewResponse toResponse(Review review) {
        return toResponse(review, users.findAuthors(List.of(review.getUserId())));
    }

    private static ReviewResponse toResponse(Review review, Map<Long, AuthorResponse> authors) {
        return new ReviewResponse(review.getId(), authors.get(review.getUserId()), review.getRating(), inOrder(review.getKinds()),
            review.getTraits().stream().map(ReviewTag::getName).toList(),
            review.getShopPoints().stream().sorted().toList(), review.getText(), review.getWaitMinutes(),
            review.getCreatedAt().toLocalDate(), review.getEditedAt() != null, review.isHidden());
    }

    /** 고른 순서와 상관없이 화면의 분류 순서로 늘어놓는다. */
    private static List<String> inOrder(Set<String> kinds) {
        return Arrays.stream(BreadKind.values()).map(BreadKind::code).filter(kinds::contains).toList();
    }

    private static LocalDateTime now() {
        return LocalDateTime.now(KOREA);
    }
}
