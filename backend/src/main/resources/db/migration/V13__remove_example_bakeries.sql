-- V7이 넣은 예시 빵집을 뺀다. 실제로 없는 가게라 배포한 지도에 나오면 안 된다.
-- 개발할 때 쓰는 예시 빵집은 SampleCourseLoader가 crumbly.sample-data=true일 때만 넣는다.
-- 이미 코스, 리뷰, 방문 기록에 쓰인 곳은 기록이 깨지지 않도록 남긴다.
DELETE FROM bakery
WHERE public_data_id IS NULL
    AND NOT EXISTS (SELECT 1 FROM course_bakery WHERE course_bakery.bakery_id = bakery.id)
    AND NOT EXISTS (SELECT 1 FROM review WHERE review.bakery_id = bakery.id)
    AND NOT EXISTS (SELECT 1 FROM visit WHERE visit.bakery_id = bakery.id)
    AND NOT EXISTS (SELECT 1 FROM stamp WHERE stamp.bakery_id = bakery.id);
