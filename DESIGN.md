---
name: Crumbly (크럼블리)
description: 다녀온 빵지순례 코스를 고르고 가져가는 밝은 커뮤니티 화면; 흰 바탕, 갈색 강조, 크림색 구역, 초콜릿 버튼, 도트 빵
colors:
  bg: "#ffffff"
  surface-soft: "#faf4ec"
  surface-wash: "#fff5e2"
  surface-pill: "#faf1e6"
  text-primary: "#2e1f17"
  text-secondary: "#6f5c52"
  text-tertiary: "#75645a"
  brand: "#8c4d12"
  on-brand: "#ffffff"
  primary: "#3b2417"
  primary-hover: "#5a3a27"
  on-primary: "#ffffff"
  star: "#e8a317"
  no-wait: "#4f6b2f"
  error: "#b0432a"
  border: "#eadfd6"
  border-soft: "#f0e6df"
  border-option: "#d9c8ba"
  border-section: "#a08a7d"
  border-field: "#8a776c"
  tile-cream: "#faf1e6"
  tile-peach: "#ffe0d6"
  tile-sand: "#f6e2c4"
  tile-butter: "#ffe9a6"
  tile-sage: "#dcefd2"
  backdrop: "rgba(0, 0, 0, .4)"
typography:
  family: "'Pretendard Variable', Pretendard, 'Noto Sans KR', sans-serif"
  logo-family: "Fredoka, 'Pretendard Variable', sans-serif"
  letter-spacing: "-0.02em"
  banner-title: "40px / 800 / line-height 48px"
  page-title: "38px / 800 / line-height 48px; 640px 이하 32px"
  section-title: "25px / 700 / line-height 36px"
  row-title: "22px / 700"
  card-title: "19-20px / 700"
  tab: "20px / 700"
  field-label: "18px / 700"
  body: "16-17px / 400 / line-height 1.5"
  meta: "15px / 400"
  minimum: "14px (개수 표시만 13px)"
rounded:
  control: "6px"
  image: "12px"
  option: "16px"
  card: "20px"
  pill: "999px"
shadows:
  header: "1px 1px 6px rgba(26, 26, 26, .12)"
  card: "0 0 20px rgba(122, 74, 10, .13)"
  float: "0 12px 40px rgba(46, 31, 23, .24)"
layout:
  header: "높이 90px, 최대 폭 1280px; 640px 이하 두 줄"
  content: "최대 폭 1200px, 좌우 여백 40px; 640px 이하 20px"
  content-exceptions: "홈 1280px, 전체 코스와 코스 상세 1120px"
  course-grid: "auto-fill, 최소 300px; 간격 40px 24px"
  bakery-panel: "405px"
  breakpoints: "640px, 900px, 960px"
components:
  button: "높이 46px, 모서리 6px; large 56px"
  icon-button: "44px 원"
  chip: "높이 44px, 알약"
  choice: "높이 54px, 모서리 6px"
  field: "높이 54px, 모서리 6px"
  avatar: "54px / 86px / 124px 원"
  map-pin: "소금빵 44px, 선택 60px, 번호 40px"
---

# Crumbly 디자인 규칙

화면을 만들거나 고칠 때 따르는 기준이다. 위 frontmatter의 값은 `frontend/src/shared/styles/variables.css`와 공통 컴포넌트에 적용되어 있다.

시안: [Crumbly 화면 개편 시안](https://claude.ai/artifact/AL6DGLd9EXNt2kqNzRTJqR)의 "구석구석 토큰 적용" 페이지 (공유를 켜기 전에는 만든 사람만 볼 수 있다). 화면 구성은 한국관광공사 대한민국 구석구석을 참고했고, 색은 Crumbly 로고의 갈색에서 시작했다.

## 기준 파일과 화면 범위

- 색, 모서리, 그림자: `shared/styles/variables.css`
- 기본 요소: `shared/styles/global.css`
- 본문 폭처럼 컴포넌트로 만들 만큼 크지 않은 클래스: `shared/styles/utilities.css`
- 공통 컴포넌트: `shared/components/`
- 헤더와 화면 틀: `app/layouts/`
- 화면 하나에서만 쓰는 스타일: 그 화면이나 컴포넌트의 `*.module.css`

| 시안 | 화면 | 라우트 |
| --- | --- | --- |
| A 홈 | `pages/home` | `/` |
| B, C 메뉴, D 담은 빵집 | `app/layouts/Header` | 모든 화면 |
| E 전체 코스 | `pages/course-list` | `/course/explore` |
| F 인기 코스 | `pages/course-popular` | `/course/popular` |
| G 동네별 코스 | `pages/course-district` | `/course/district` |
| H 이동수단별 코스 | `pages/course-transport` | `/course/transport` |
| I 코스 상세 | `pages/course-detail` | `/course/:courseId` |
| J 빵집 지도 | `pages/bakery-list` | `/bakery-explore` |
| K 빵집 상세 | `pages/bakery-detail` | `/bakery-detail/:bakeryId` |
| L 다녀온 사람의 한 줄 | `pages/bakery-tips` | `/bakery-tips` |
| M 내 코스 | `pages/my-courses` | `/course/my`, `/course/my?tab=visited` |
| N 코스 만들기 | `pages/course-editor` | `/course/create`, `/course/my/:courseId/edit` |
| O 마이페이지 | `pages/my-page` | `/mypage` |
| P 프로필 수정 | `pages/profile-edit` | `/mypage/edit` |
| Q 다른 사람 | `pages/user` | `/user/:userId` |

갈 코스 상세(`pages/plan-detail`), 다녀온 기록(`pages/course-record`), 로그인(`features/auth`, `pages/auth`)은 새 시안이 없어서 같은 토큰과 컴포넌트로 맞췄다. 오류 화면과 없는 주소 화면(`pages/error`)도 마찬가지다.

## 이름 붙인 규칙

- **갈색은 지금 상태, 초콜릿은 다음 행동**: 고른 탭, 방문 번호, 아이콘, 태그 글자는 `brand`다. 저장, 가져오기, 만들기처럼 앞으로 나아가는 버튼은 `primary`다. 두 색의 역할을 바꾸지 않는다.
- **크림색 구역으로 나누기**: 화면 위쪽의 프로필과 한 줄 소개, 요약, 빈 상태는 `surface-wash`로 칠한다. 카드를 여러 겹 겹치지 않는다.
- **번호는 하나로 이어지게**: 목록의 방문 번호와 지도 핀의 번호를 항상 맞춘다. 순서를 바꾸면 둘이 함께 바뀐다.
- **기다린 시간을 먼저**: 다녀온 사람의 한 줄은 기다린 시간을 카드 맨 위에 둔다. 바로 입장은 `no-wait` 초록이며 글자로도 적는다.
- **모르는 값은 비우기**: 적지 않은 시각, 대기, 별점을 0이나 추정값으로 채우지 않는다.

## Colors

| 글자 | 바탕 | 대비 |
| --- | --- | --- |
| `text-primary` | `bg` / 빵 그림 바탕 | 15.9:1 / 12.5:1 이상 |
| `text-secondary` | `bg` / `surface-wash` / `surface-pill` | 6.3:1 / 5.8:1 / 5.6:1 |
| `text-tertiary` | `bg` / `surface-soft` | 5.6:1 / 5.2:1 |
| `on-primary` | `primary` | 14.5:1 |
| `on-brand` | `brand` | 6.6:1 |
| `brand` | `bg` / `surface-wash` / `surface-pill` | 6.6:1 / 6.1:1 / 5.9:1 |
| 흰색 | `no-wait` | 6.0:1 |
| `error` | `bg` / `surface-wash` | 5.7:1 / 5.3:1 |

- 색은 `variables.css`의 변수로만 쓴다. frontmatter의 이름 앞에 `--color-`를 붙이면 변수 이름이다(`bg`만 `--color-background`). 사진 위의 글자와 화살표, 네이버 지도에 넘기는 선 색만 예외다.
- `star`는 별 모양에만 쓴다. 대비가 낮으므로 옆에 점수를 글자로 적는다.
- 선은 역할로 고른다. 목록의 시작은 `border-section`, 줄 사이는 `border`, 카드 안쪽은 `border-soft`, 입력칸은 `border-field`, 고르는 버튼은 `border-option`이다.
- 빵 그림 바탕색(`tile-*`)에 지역이나 상태 같은 뜻을 붙이지 않는다.

## Typography

본문과 제목은 Pretendard, 로고만 Fredoka를 쓴다. 두 글꼴은 `frontend/index.html`에서 불러온다. 굵기는 제목 800, 소제목과 버튼 700, 이름표 600, 본문 400이다. 한국어 단어가 중간에 끊기지 않도록 `word-break: keep-all`을 쓴다.

한 화면에 `h1`은 하나다. 제목은 직접 스타일을 쓰지 않고 `PageHeader`와 `SectionTitle`을 쓴다.

## Layout

헤더에는 로고, 메뉴(코스, 빵집, 내 코스), 담은 빵집·지도·마이페이지 아이콘을 둔다. 코스와 빵집은 누르면 아래로 넓게 펼쳐지고 뒤 화면을 어둡게 한다. Esc나 바깥을 누르면 닫힌다. 지금 보는 메뉴는 갈색 글자와 아래 2px 선으로 표시한다.

- 900px 이하: 두 단으로 나눈 화면과 펼친 메뉴를 한 단으로 바꾼다. 지도 화면은 지도가 위로 올라간다.
- 960px 이하: 코스 만들기, 기록, 프로필 수정의 오른쪽 칸이 아래로 내려간다.
- 640px 이하: 헤더 메뉴를 둘째 줄로 내리고 양 끝을 맞춘다. 본문 여백은 20px이다.

그림자는 떠 있는 것(`float`), 한 줄 카드와 순위 카드(`card`), 헤더에만 쓴다. 코스 카드에는 그림자가 없다.

## Components

새 화면을 만들기 전에 `shared/components/`를 먼저 본다.

| 하는 일 | 컴포넌트 |
| --- | --- |
| 화면 제목, 소제목 | `PageHeader`, `SectionTitle`, `BackLink`, `MoreLink` |
| 누르기 | `Button`, `ButtonLink`, `IconButton`, `PhotoButton`, `CopyLinkButton` |
| 하나 고르기 | `ChipGroup`(알약), `Tabs`(목록 바꾸기), `SortButtons`(정렬), `Dropdown`(펼쳐서 고르기) |
| 여러 개 고르기 | `ChoiceGrid`(빵 종류), `TraitPicker`(특징 태그), `TagInput`(직접 적는 태그) |
| 입력 | `Field`, `TextField`, `TextArea`, `SearchField`, `ToggleSwitch` |
| 보여주기 | `Cover`(사진 또는 식빵), `Avatar`, `Tag`, `HashTags`, `StepNumber`, `ViewLikeCount`, `ResultCount` |
| 글 쓰고 보기 | `Composer`, `PostItem`, `EditablePost`(내 글이면 고치고 지우기) (댓글과 리뷰) |
| 상태 | `EmptyState`, `PageStatus` |
| 지도, 창 | `MapView`, `Modal`, `ConfirmDialog` |

코스와 빵집 모양은 `features/`에 있다. 코스 묶음은 `CourseGrid`, 실제 길을 그린 지도는 `RouteMap`, 사진이 왼쪽인 줄은 `CourseRow`, 지도와 순서 카드는 `StopExplorer`, 한 줄은 `TipGrid`, 빵집은 `BakeryRow`와 `BakeryCard`, 사람은 `ProfileHero`와 `PersonRow`를 쓴다.

### 버튼

- `primary`: 화면의 주된 행동. 한 묶음에 하나만 둔다.
- `secondary`: 흰 바탕에 갈색 테두리. 되돌릴 수 있거나 덜 중요한 행동.
- `soft`: 카드 안에서 다른 화면으로 가는 작은 버튼.
- `text`: 취소, 빼기처럼 눈에 띄지 않아도 되는 행동.
- 화면을 끝내는 버튼만 `large`로 키운다. 누를 수 없을 때는 무엇이 필요한지 옆이나 아래에 적는다.

### 빵 종류와 태그

빵은 여섯 가지로만 나눈다. 소금빵, 바게트 같은 세부 이름은 고르게 하지 않는다. 이름과 그림은 `shared/lib/bread.ts`에 있다.

| 분류 | 프로필 그림 |
| --- | --- |
| 식빵·모닝빵 | 산 모양 식빵 |
| 식사빵·하드계열 | 칼집 낸 하드빵 |
| 페이스트리 | 크루아상 |
| 간식·조리빵 | 소시지빵 |
| 구움과자 | 초코칩 쿠키 |
| 케이크·디저트 | 딸기 케이크 |

특징 태그는 맛·풍미, 식감, 재료·식이, 상황·보관으로 묶고 다섯 개까지 고른다(`shared/lib/trait.ts`). 상황·보관은 취향이 아니라 빵의 정보라서 리뷰에만 있다. 프로필의 취향 태그는 직접 적을 수도 있다.

재료·식이는 먹어본 사람이 고른 정보라 틀릴 수 있다. 리뷰에서는 알레르기가 있으면 가게에 확인하라는 안내를 항상 함께 보여준다.

### 코스

- 대표 사진이 없으면 모든 코스에 크림색 바탕의 같은 식빵을 쓴다.
- 코스 상세에서 지도 핀이나 순서 카드를 누르면 아래에 그 빵집의 기록이 나온다. 선은 실제 길을 따라 실선으로 그린다. 길을 받지 못했거나 대중교통인 구간만 직선 점선으로 잇고, 실제 길과 다르다고 아래에 적는다.
- 인기 코스는 좋아요를 받은 코스만 10위까지 보여준다. 좋아요가 같으면 많이 본 코스가 먼저다.
- 여러 동네를 지나는 코스는 동네별 화면에서 지나는 동네마다 보여준다.
- 시간은 `describeMinutes`로 "약 1시간 5분"처럼 5분 단위로 올려서 적는다. 총 소요시간을 크게 보여주는 화면에는 무엇을 더한 시간인지(`ESTIMATE_NOTE`) 함께 적는다.
- 이동수단은 코스의 대표 하나를 고르고, 필요한 구간만 따로 바꾼다. 대표를 바꾸면 따로 바꾸지 않은 구간만 따라간다.
- 가져온 코스는 만들 때와 공개한 뒤 모두 `CourseSource`로 원본을 밝힌다. 원본이 비공개가 되거나 지워지면 적지 않는다.
- 코스 상세의 주된 버튼은 남의 코스면 "이 코스 가져오기", 내 코스면 "코스 고치기"다. 가져간 사람이 없으면 0명이라고 적지 않는다.
- 코스를 지울 때는 `ConfirmDialog`로 한 번 더 묻는다.
- 갈 코스는 나만 볼 수 있다. 다녀온 날이 있고 빵집이 두 곳 이상이어야 공개할 수 있으며, 안 될 때는 이유를 적는다.

### 빵집

- 목록 한 줄에는 이름, 동네, 별점, 리뷰 수, 찜, 담기를 둔다. 리뷰가 없으면 "별점 없음"이라고 적는다.
- 별은 찜이고 마이페이지에 모인다. 가방은 담기이고 헤더의 담은 빵집에 모여 코스 만들기로 이어진다. 담기는 로그인하지 않아도 되며 이 탭에만 저장된다.
- 지도를 옮기면 목록도 지금 보이는 지역으로 바뀐다. 가까운 핀은 개수가 적힌 동그라미로 묶는다.
- 공공데이터에는 메뉴가 없으므로 지도 목록에 빵 종류 필터를 두지 않는다.

### 사람

닉네임을 누르면 `/user/:userId`로 간다. 프로필 그림, 소개, 좋아하는 빵, 취향 태그, 팔로워 수, 공개한 코스, 남긴 한 줄을 보여준다. 이메일, 갈 코스, 나만 보는 코스는 보여주지 않는다.

팔로우를 취소한 사람은 잘못 눌렀을 때 되돌릴 수 있게, 마이페이지를 다시 열 때까지 목록에 남긴다.

### 댓글과 리뷰

내가 쓴 글에만 "고치기"와 "지우기"를 둔다. 고칠 때는 그 자리에서 `Composer`로 바꾸고, 고친 글에는 날짜 옆에 "수정됨"을 적는다. 지울 때는 `ConfirmDialog`로 한 번 더 묻는다.

리뷰는 한 사람이 빵집마다 하나만 쓴다. 이미 썼으면 쓰는 칸 대신 내 리뷰에서 고칠 수 있다고 알려준다.

### 로그인

가입과 로그인은 "Google로 계속하기" 하나다. 로그인이 필요한 버튼을 누르면 보던 화면 위에 창을 띄우고 이유를 한 줄로 알려준다. 로그인이 필요한 주소를 바로 열면 같은 내용을 `/login`에서 보여준다.

### 빵 그림

26×26칸 도트 SVG다. 진한 갈색(`#6b3a1e`) 외곽선, 왼쪽 위의 밝은 면, 오른쪽 아래의 어두운 면을 쓰고 같은 눈·입·볼터치를 넣는다. 파일은 `frontend/src/assets/breads/`에 있다.

- 크기는 13의 배수(39, 52, 65, 78, 91, 104, 130, 182, 208, 260px)만 쓴다. 그 밖의 크기는 칸 굵기가 고르지 않게 보인다.
- 회전하거나 비율을 바꾸지 않는다.
- 도트는 빵 그림에만 쓴다. 아이콘은 24×24 선 그림(`assets/icons/`)이고 색은 글자색을 따른다.

## Voice

짧은 해요체로 쓴다. 기능 이름보다 사용자가 하는 일을 말한다.

| 쓰기 | 쓰지 않기 |
| --- | --- |
| 이 코스 가져오기 | 코스 복제 |
| 다녀왔어요 | 방문 인증 |
| 갈 코스로 저장하기 | 제출 |

방문 날짜는 사용자가 직접 적은 값이므로 "인증"이라고 표현하지 않는다.

## Accessibility

- 초점 테두리는 `brand` 3px, 간격 2px이다. 없애지 않는다.
- 누르는 영역은 44px 이상이다. 640px 이하의 코스 순서 버튼만 폭이 38px이다.
- 고른 상태는 `aria-pressed`로 알리고 스타일도 이 속성에 맞춰 준다. 색과 함께 채운 아이콘, 밑줄, 글자 중 하나를 같이 바꾼다.
- 아이콘만 있는 버튼에는 대상 이름을 넣는다. 예: "골목식빵 담기".
- 장식인 빵 그림과 사진은 `alt=""`로 둔다.
- 움직임은 상태 변화에만 쓰고 `prefers-reduced-motion`을 따른다.

## 문서 유지 방법

토큰이나 공통 컴포넌트를 바꾸면 이 문서와 `variables.css`를 같은 변경에서 고친다. 화면 하나에서만 쓰는 값은 공통 규칙으로 적지 않는다.
