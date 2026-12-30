package com.crumbly.backend.course.service;

import com.crumbly.backend.course.dto.AuthorResponse;
import com.crumbly.backend.course.dto.CourseResponse;
import com.crumbly.backend.course.dto.CourseResponse.SourceResponse;
import com.crumbly.backend.course.dto.CourseResponse.StopResponse;
import com.crumbly.backend.course.dto.TipResponse;
import com.crumbly.backend.course.entity.Course;
import com.crumbly.backend.course.entity.CourseStop;
import com.crumbly.backend.course.entity.CourseTag;
import com.crumbly.backend.course.repository.CourseRepository;
import com.crumbly.backend.course.repository.CourseRepository.CourseCount;
import com.crumbly.backend.course.repository.CourseRepository.Nickname;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalTime;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;

/** 코스를 조회한다. viewerId는 보고 있는 회원이고, 로그인하지 않았으면 null이다. */
@Service
@Transactional(readOnly = true)
public class CourseReader {

    private final CourseRepository courses;

    public CourseReader(CourseRepository courses) {
        this.courses = courses;
    }

    public List<CourseResponse> getPublicCourses(Long viewerId) {
        return toResponses(courses.findPublic(), viewerId);
    }

    public List<CourseResponse> getMyCourses(long userId) {
        return toResponses(courses.findByOwner(userId), userId);
    }

    /** 비공개 코스는 있다는 사실도 알려주지 않도록 403이 아니라 404로 응답한다. */
    public CourseResponse getCourse(long courseId, Long viewerId) {
        return courses.findWithStops(courseId)
            .filter(course -> course.isPublic() || course.isOwnedBy(viewerId))
            .map(course -> toResponses(List.of(course), viewerId).get(0))
            .orElseThrow(CourseReader::notFound);
    }

    public List<TipResponse> getPublicTips(Long bakeryId) {
        List<CourseStop> stops = courses.findPublicTips().stream()
            .filter(stop -> bakeryId == null || bakeryId.equals(stop.getBakery().getId()))
            .toList();
        var nicknames = findNicknames(stops.stream().map(stop -> stop.getCourse().getUserId()));
        return stops.stream().map(stop -> toTip(stop, nicknames)).toList();
    }

    static ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "코스를 찾을 수 없습니다.");
    }

    /** 코스마다 따로 묻지 않도록 필요한 값을 한 번에 모아서 붙인다. */
    private List<CourseResponse> toResponses(List<Course> found, Long viewerId) {
        if (found.isEmpty()) return List.of();

        Map<Long, Course> sources = courses.findAllById(
                found.stream().map(Course::getSourceCourseId).filter(Objects::nonNull).distinct().toList())
            .stream().filter(Course::isPublic).collect(Collectors.toMap(Course::getId, Function.identity()));
        Map<Long, String> nicknames = findNicknames(
            Stream.concat(found.stream(), sources.values().stream()).map(Course::getUserId));
        List<Long> courseIds = found.stream().map(Course::getId).toList();
        Map<Long, Long> likes = toMap(courses.countLikes(courseIds));
        Map<Long, Long> takers = toMap(courses.countTakers(courseIds));
        Set<Long> liked = viewerId == null ? Set.of() : new HashSet<>(courses.findLikedCourseIds(viewerId));

        return found.stream().map(course -> {
            Course source = sources.get(course.getSourceCourseId());
            boolean showTips = course.isTipPublic() || course.isOwnedBy(viewerId);
            return new CourseResponse(
                course.getId(), course.getTitle(), Objects.requireNonNullElse(course.getIntroduction(), ""),
                course.getTransport(), course.getEstimatedMinutes(),
                course.getTags().stream().map(CourseTag::getName).toList(),
                toAuthor(course, nicknames),
                course.getStops().stream().map(stop -> toStop(stop, showTips)).toList(),
                course.getCoverImageUrl(), course.getVisitedOn(), course.isPublic(), course.isTipPublic(),
                course.getViewCount(), likes.getOrDefault(course.getId(), 0L), liked.contains(course.getId()),
                takers.getOrDefault(course.getId(), 0L),
                source == null ? null
                    : new SourceResponse(source.getId(), source.getTitle(), nicknames.get(source.getUserId())));
        }).toList();
    }

    private Map<Long, String> findNicknames(Stream<Long> userIds) {
        Collection<Long> ids = userIds.collect(Collectors.toSet());
        if (ids.isEmpty()) return Map.of();
        return courses.findNicknames(ids).stream().collect(Collectors.toMap(Nickname::getId, Nickname::getNickname));
    }

    private static Map<Long, Long> toMap(List<CourseCount> counts) {
        return counts.stream().collect(Collectors.toMap(CourseCount::getId, CourseCount::getTotal));
    }

    private static StopResponse toStop(CourseStop stop, boolean showTip) {
        var bakery = stop.getBakery();
        return new StopResponse(
            bakery.getId(), bakery.getName(), bakery.getDistrict(), bakery.getLatitude(), bakery.getLongitude(),
            stop.getTransportToNext(), stop.getTravelMinutesToNext(),
            toText(stop.getArrivedAt()), stop.getWaitMinutes(),
            showTip && stop.getTip() != null ? stop.getTip() : "");
    }

    private static TipResponse toTip(CourseStop stop, Map<Long, String> nicknames) {
        var course = stop.getCourse();
        var bakery = stop.getBakery();
        return new TipResponse(
            course.isPublic() ? course.getId() : null, course.isPublic() ? course.getTitle() : null,
            bakery.getId(), bakery.getName(), bakery.getDistrict(), toAuthor(course, nicknames),
            course.getVisitedOn(), toText(stop.getArrivedAt()), stop.getWaitMinutes(), stop.getTip());
    }

    private static AuthorResponse toAuthor(Course course, Map<Long, String> nicknames) {
        return new AuthorResponse(course.getUserId(), nicknames.get(course.getUserId()));
    }

    /** LocalTime은 초가 0이면 "09:30"으로 바뀐다. */
    private static String toText(LocalTime time) {
        return time == null ? null : time.withSecond(0).toString();
    }
}
