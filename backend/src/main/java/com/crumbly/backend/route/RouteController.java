package com.crumbly.backend.route;

import com.crumbly.backend.course.entity.Transport;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/routes")
public class RouteController {

    private final RouteService routes;

    public RouteController(RouteService routes) {
        this.routes = routes;
    }

    /** 저장하기 전의 코스도 그릴 수 있도록 코스가 아니라 빵집 두 곳을 받는다. */
    @GetMapping
    public List<Coordinate> getPath(@RequestParam long from, @RequestParam long to, @RequestParam Transport transport) {
        return routes.findPath(from, to, transport);
    }
}
