package com.crumbly.backend.course.service;

import com.crumbly.backend.bakery.entity.Bakery;
import com.crumbly.backend.bakery.repository.BakeryRepository;
import com.crumbly.backend.course.dto.EstimateRequest;
import com.crumbly.backend.course.dto.EstimateResponse;
import com.crumbly.backend.course.dto.PlanRequest;
import com.crumbly.backend.course.dto.StopRequest;
import com.crumbly.backend.course.dto.VisitRequest;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;
import com.crumbly.backend.course.entity.CourseTag;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.course.repository.CourseTagRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

/** 코스를 만들고 고치고 지운다. 고치는 일은 모두 만든 사람만 할 수 있다. */
@Service
@Transactional
public class CourseService {

    private static final ZoneId KOREA = ZoneId.of("Asia/Seoul");

    private final CourseRepository courses;
    private final CourseTagRepository tags;
    private final BakeryRepository bakeries;

    public CourseService(CourseRepository courses, CourseTagRepository tags, BakeryRepository bakeries) {
        this.courses = courses;
        this.tags = tags;
        this.bakeries = bakeries;
    }

    public long create(long userId, PlanRequest request) {
        Long sourceId = request.sourceCourseId();
        if (sourceId != null) requireVisible(sourceId, userId);

        var course = new Course(userId, sourceId);
        describe(course, request);
        course.addStops(toStops(request.stops()));
        return courses.save(course).getId();
    }

    /** 다녀온 코스를 고치면 그대로 남아 있는 빵집의 기록은 지키고, 뺀 빵집의 기록만 지운다. */
    public void update(long userId, long courseId, PlanRequest request) {
        var course = findMine(userId, courseId);
        var before = stopsByBakery(course);
        describe(course, request);

        replaceStops(course, toStops(request.stops()).stream().map(stop -> {
            var old = before.get(stop.getBakery().getId());
            return old == null ? stop : stop.withRecord(old.getArrivedAt(), old.getWaitMinutes(), old.getTip());
        }).toList());
        requirePublishable(course, course.isPublic() || course.isTipPublic());
    }

    public void delete(long userId, long courseId) {
        courses.delete(findMine(userId, courseId));
    }

    /** 갈 코스에 다녀온 날과 기록을 남기거나, 이미 남긴 기록을 고친다. */
    public void recordVisit(long userId, long courseId, VisitRequest request) {
        if (request.visitedOn().isAfter(LocalDate.now(KOREA))) throw badRequest("다녀온 날은 오늘보다 뒤일 수 없습니다.");

        var course = findMine(userId, courseId);
        var before = stopsByBakery(course);
        requireDistinct(request.stops().stream().map(VisitRequest.StopRecord::bakeryId).toList());

        replaceStops(course, request.stops().stream().map(stop -> {
            var planned = before.get(stop.bakeryId());
            if (planned == null) throw badRequest("코스에 없는 빵집입니다.");
            return new CourseStop(planned.getBakery(), planned.getTransportToNext())
                .withRecord(stop.arrivedAt(), stop.waitMinutes(), blankToNull(stop.tip()));
        }).toList());
        course.recordVisit(request.visitedOn(), request.isPublic(), request.isTipPublic());
        requirePublishable(course, request.isPublic() || request.isTipPublic());
    }

    public void setPublic(long userId, long courseId, boolean isPublic) {
        var course = findMine(userId, courseId);
        course.setPublic(isPublic);
        requirePublishable(course, isPublic);
    }

    public void setLiked(long userId, long courseId, boolean liked) {
        requireVisible(courseId, userId);
        if (liked) courses.addLike(userId, courseId);
        else courses.removeLike(userId, courseId);
    }

    public void countView(long courseId, Long viewerId) {
        courses.addView(courseId, viewerId);
    }

    /** 저장하지 않고 예상 시간만 구한다. 저장할 때와 같은 계산을 쓴다. */
    @Transactional(readOnly = true)
    public EstimateResponse estimate(EstimateRequest request) {
        var course = new Course(0, null);
        course.describe("", "", request.transport(), List.of());
        course.addStops(toStops(request.stops()));
        return EstimateResponse.of(course);
    }

    private void describe(Course course, PlanRequest request) {
        course.describe(request.title().strip(), blankToNull(request.introduction()), request.transport(),
            findOrCreateTags(request.tags()));
    }

    private List<CourseTag> findOrCreateTags(Collection<String> names) {
        if (names.isEmpty()) return List.of();
        names.forEach(tags::addIfNew);
        return tags.findByNameIn(names);
    }

    private List<CourseStop> toStops(List<StopRequest> requests) {
        List<Long> ids = requests.stream().map(StopRequest::bakeryId).toList();
        requireDistinct(ids);
        Map<Long, Bakery> found = bakeries.findAllById(ids).stream()
            .collect(Collectors.toMap(Bakery::getId, Function.identity()));
        if (found.size() < ids.size()) throw badRequest("찾을 수 없는 빵집이 있습니다.");

        return requests.stream()
            .map(stop -> new CourseStop(found.get(stop.bakeryId()), stop.transportToNext()))
            .toList();
    }

    /** 방문 순서가 겹칠 수 없는 제약이 있어서, 먼저 지운 것을 DB에 반영한 뒤 새로 넣는다. */
    private void replaceStops(Course course, List<CourseStop> stops) {
        course.removeStops();
        courses.flush();
        course.addStops(stops);
    }

    private Course findMine(long userId, long courseId) {
        return courses.findWithStops(courseId)
            .filter(course -> course.isOwnedBy(userId))
            .orElseThrow(CourseReader::notFound);
    }

    private void requireVisible(long courseId, long userId) {
        courses.findById(courseId)
            .filter(course -> course.isPublic() || course.isOwnedBy(userId))
            .orElseThrow(CourseReader::notFound);
    }

    private static void requirePublishable(Course course, boolean wantsPublic) {
        if (wantsPublic && !course.canBePublic()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "다녀온 날이 있고 두 곳 이상 다녀와야 공개할 수 있습니다.");
        }
    }

    private static Map<Long, CourseStop> stopsByBakery(Course course) {
        return course.getStops().stream()
            .collect(Collectors.toMap(stop -> stop.getBakery().getId(), Function.identity()));
    }

    private static void requireDistinct(List<Long> bakeryIds) {
        if (new HashSet<>(bakeryIds).size() < bakeryIds.size()) throw badRequest("같은 빵집을 두 번 담을 수 없습니다.");
    }

    private static ResponseStatusException badRequest(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }

    private static String blankToNull(String value) {
        return value.isBlank() ? null : value.strip();
    }
}
