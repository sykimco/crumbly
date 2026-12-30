package com.crumbly.backend.course.controller;

import com.crumbly.backend.auth.GoogleAccountService;
import com.crumbly.backend.course.dto.CourseCountsResponse;
import com.crumbly.backend.course.dto.CourseResponse;
import com.crumbly.backend.course.dto.EstimateRequest;
import com.crumbly.backend.course.dto.EstimateResponse;
import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.PublicRequest;
import com.crumbly.backend.course.dto.TipResponse;
import com.crumbly.backend.course.dto.VisitRequest;
import com.crumbly.backend.course.entity.Transport;
import com.crumbly.backend.course.service.CourseReader;
import com.crumbly.backend.course.service.CourseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseReader reader;
    private final CourseService service;
    private final GoogleAccountService accounts;

    public CourseController(CourseReader reader, CourseService service, GoogleAccountService accounts) {
        this.reader = reader;
        this.service = service;
        this.accounts = accounts;
    }

    /** 공개한 코스. district(예: 중구)와 transport(예: WALK)를 주면 맞는 것만 돌려준다. */
    @GetMapping
    public List<CourseResponse> getPublicCourses(
            @AuthenticationPrincipal OidcUser user,
            @RequestParam(required = false) String district, @RequestParam(required = false) Transport transport
    ) {
        return reader.getPublicCourses(district, transport, viewerId(user));
    }

    /** 좋아요를 많이 받은 공개 코스 10개 */
    @GetMapping("/popular")
    public List<CourseResponse> getPopularCourses(@AuthenticationPrincipal OidcUser user) {
        return reader.getPopularCourses(viewerId(user));
    }

    /** 동네와 이동수단마다 공개 코스가 몇 개인지 */
    @GetMapping("/counts")
    public CourseCountsResponse getCounts() {
        return reader.getCounts();
    }

    @GetMapping("/my")
    public List<CourseResponse> getMyCourses(@AuthenticationPrincipal OidcUser user) {
        return reader.getMyCourses(memberId(user));
    }

    /** 다녀온 사람이 공개한 한 줄. bakeryId를 주지 않으면 모든 빵집의 것을 돌려준다. */
    @GetMapping("/tips")
    public List<TipResponse> getPublicTips(@RequestParam(required = false) Long bakeryId) {
        return reader.getPublicTips(bakeryId);
    }

    @GetMapping("/{courseId}")
    public CourseResponse getCourse(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId) {
        Long viewerId = viewerId(user);
        service.countView(courseId, viewerId);
        return reader.getCourse(courseId, viewerId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CourseResponse create(@AuthenticationPrincipal OidcUser user, @Valid @RequestBody PlanRequest request) {
        long userId = memberId(user);
        return reader.getCourse(service.create(userId, request), userId);
    }

    /** 저장하기 전에 예상 시간만 구한다. */
    @PostMapping("/estimate")
    public EstimateResponse estimate(@Valid @RequestBody EstimateRequest request) {
        return service.estimate(request);
    }

    @PutMapping("/{courseId}")
    public CourseResponse update(
            @AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @Valid @RequestBody PlanRequest request
    ) {
        long userId = memberId(user);
        service.update(userId, courseId, request);
        return reader.getCourse(courseId, userId);
    }

    @DeleteMapping("/{courseId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId) {
        service.delete(memberId(user), courseId);
    }

    @PutMapping("/{courseId}/visit")
    public CourseResponse recordVisit(
            @AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @Valid @RequestBody VisitRequest request
    ) {
        long userId = memberId(user);
        service.recordVisit(userId, courseId, request);
        return reader.getCourse(courseId, userId);
    }

    @PutMapping("/{courseId}/public")
    public CourseResponse setPublic(
            @AuthenticationPrincipal OidcUser user, @PathVariable long courseId, @RequestBody PublicRequest request
    ) {
        long userId = memberId(user);
        service.setPublic(userId, courseId, request.isPublic());
        return reader.getCourse(courseId, userId);
    }

    @PutMapping("/{courseId}/like")
    public CourseResponse like(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId) {
        return setLiked(memberId(user), courseId, true);
    }

    @DeleteMapping("/{courseId}/like")
    public CourseResponse unlike(@AuthenticationPrincipal OidcUser user, @PathVariable long courseId) {
        return setLiked(memberId(user), courseId, false);
    }

    private CourseResponse setLiked(long userId, long courseId, boolean liked) {
        service.setLiked(userId, courseId, liked);
        return reader.getCourse(courseId, userId);
    }

    private long memberId(OidcUser user) {
        return accounts.getCurrent(user).id();
    }

    /** 로그인하지 않은 사람도 볼 수 있는 화면에서 쓴다. */
    private Long viewerId(OidcUser user) {
        return user == null ? null : memberId(user);
    }
}
