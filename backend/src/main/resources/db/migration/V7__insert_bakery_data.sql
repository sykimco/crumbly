INSERT INTO bakery (
    name,
    address,
    district,
    phone_number,
    image_url,
    stamp_image_url,
    latitude,
    longitude,
    description
)
VALUES
(
    '크럼블 베이커리',
    '대전광역시 중구 중앙로 1',
    '중구',
    '042-111-1111',
    NULL,
    NULL,
    36.3271000,
    127.4275000,
    '매일 다양한 종류의 빵을 선보이는 베이커리입니다.'
),
(
    '소소한 빵집',
    '대전광역시 서구 둔산로 1',
    '서구',
    '042-222-2222',
    NULL,
    NULL,
    36.3510000,
    127.3780000,
    '소금빵과 다양한 디저트를 만나볼 수 있는 베이커리입니다.'
),
(
    '빵긋 베이커리',
    '대전광역시 유성구 대학로 1',
    '유성구',
    '042-333-3333',
    NULL,
    NULL,
    36.3620000,
    127.3560000,
    '다양한 종류의 빵과 디저트를 판매하는 베이커리입니다.'
),
(
    '오늘의 빵',
    '대전광역시 동구 중앙로 1',
    '동구',
    '042-444-4444',
    NULL,
    NULL,
    36.3320000,
    127.4400000,
    '매일 즐길 수 있는 다양한 빵을 판매하는 베이커리입니다.'
);


INSERT INTO bakery_business_hour (
    bakery_id,
    day_of_week,
    open_time,
    close_time,
    is_closed
)
VALUES
(1, 'MONDAY', '09:00:00', '21:00:00', FALSE),
(1, 'TUESDAY', '09:00:00', '21:00:00', FALSE),
(1, 'WEDNESDAY', '09:00:00', '21:00:00', FALSE),
(1, 'THURSDAY', '09:00:00', '21:00:00', FALSE),
(1, 'FRIDAY', '09:00:00', '21:00:00', FALSE),
(1, 'SATURDAY', '09:00:00', '21:00:00', FALSE),
(1, 'SUNDAY', NULL, NULL, TRUE),

(2, 'MONDAY', '10:00:00', '20:00:00', FALSE),
(2, 'TUESDAY', '10:00:00', '20:00:00', FALSE),
(2, 'WEDNESDAY', '10:00:00', '20:00:00', FALSE),
(2, 'THURSDAY', '10:00:00', '20:00:00', FALSE),
(2, 'FRIDAY', '10:00:00', '20:00:00', FALSE),
(2, 'SATURDAY', '10:00:00', '20:00:00', FALSE),
(2, 'SUNDAY', '10:00:00', '18:00:00', FALSE),

(3, 'MONDAY', '09:30:00', '21:00:00', FALSE),
(3, 'TUESDAY', '09:30:00', '21:00:00', FALSE),
(3, 'WEDNESDAY', '09:30:00', '21:00:00', FALSE),
(3, 'THURSDAY', '09:30:00', '21:00:00', FALSE),
(3, 'FRIDAY', '09:30:00', '21:00:00', FALSE),
(3, 'SATURDAY', '09:30:00', '21:00:00', FALSE),
(3, 'SUNDAY', NULL, NULL, TRUE),

(4, 'MONDAY', '08:00:00', '20:00:00', FALSE),
(4, 'TUESDAY', '08:00:00', '20:00:00', FALSE),
(4, 'WEDNESDAY', '08:00:00', '20:00:00', FALSE),
(4, 'THURSDAY', '08:00:00', '20:00:00', FALSE),
(4, 'FRIDAY', '08:00:00', '20:00:00', FALSE),
(4, 'SATURDAY', '08:00:00', '20:00:00', FALSE),
(4, 'SUNDAY', '08:00:00', '18:00:00', FALSE);


INSERT INTO bakery_features (
    bakery_id,
    bakery_type
)
VALUES
(1, 'CAFE'),
(1, 'TAKEOUT'),
(2, 'DESSERT'),
(2, 'TAKEOUT'),
(3, 'CAFE'),
(3, 'DESSERT'),
(4, 'TAKEOUT');


INSERT INTO bread (
    name,
    category,
    bakery_id,
    image_url
)
VALUES
('소금빵', 'SALT_BREAD', 1, NULL),
('크루아상', 'CROISSANT', 1, NULL),
('식빵', 'BREAD', 1, NULL),

('소금빵', 'SALT_BREAD', 2, NULL),
('마들렌', 'DESSERT', 2, NULL),
('휘낭시에', 'DESSERT', 2, NULL),

('크루아상', 'CROISSANT', 3, NULL),
('케이크', 'DESSERT', 3, NULL),
('식빵', 'BREAD', 3, NULL),

('소금빵', 'SALT_BREAD', 4, NULL),
('크루아상', 'CROISSANT', 4, NULL),
('마들렌', 'DESSERT', 4, NULL);