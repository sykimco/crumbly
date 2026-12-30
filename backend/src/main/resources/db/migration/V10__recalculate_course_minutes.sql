-- 우회계수를 1.3에서 1.5로 올리면서, 이미 저장된 코스의 예상 시간도 같은 공식으로 다시 계산한다.
-- 공식은 TravelTimeEstimator에 있다. 여기 값은 이때 한 번만 쓰는 값이라, 나중에 공식이 바뀌어도 고치지 않는다.
UPDATE course_bakery stop
    JOIN (
        SELECT leg.id,
               leg.transportation_to_next AS transportation,
               1.5 * 2 * 6371 * ASIN(SQRT(
                   POW(SIN(RADIANS(leg.to_latitude - leg.from_latitude) / 2), 2)
                   + COS(RADIANS(leg.from_latitude)) * COS(RADIANS(leg.to_latitude))
                   * POW(SIN(RADIANS(leg.to_longitude - leg.from_longitude) / 2), 2)
               )) AS km
        FROM (
            SELECT cb.id,
                   cb.transportation_to_next,
                   b.latitude AS from_latitude,
                   b.longitude AS from_longitude,
                   LEAD(b.latitude) OVER by_order AS to_latitude,
                   LEAD(b.longitude) OVER by_order AS to_longitude
            FROM course_bakery cb
                JOIN bakery b ON b.id = cb.bakery_id
            WINDOW by_order AS (PARTITION BY cb.course_id ORDER BY cb.visit_order)
        ) leg
        WHERE leg.to_latitude IS NOT NULL
          AND leg.transportation_to_next IS NOT NULL
    ) road ON road.id = stop.id
SET stop.travel_minutes_to_next = CEIL(CASE road.transportation
    WHEN 'WALK' THEN road.km / 4 * 60
    WHEN 'TRANSIT' THEN LEAST(road.km / 17 * 60 + 12, road.km / 4 * 60)
    WHEN 'CAR' THEN road.km / 25 * 60 + 7
END);

UPDATE course c
    JOIN (
        SELECT course_id, COALESCE(SUM(travel_minutes_to_next), 0) + COUNT(*) * 20 AS minutes
        FROM course_bakery
        GROUP BY course_id
    ) total ON total.course_id = c.id
SET c.estimated_minutes = total.minutes;
