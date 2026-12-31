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
  bar: "#f1dcc0"
  bar-first: "#e6c08f"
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
  content-exceptions: "홈 1280px, 전체 코스 1120px"
  course-grid: "auto-fill, 최소 300px; 간격 40px 24px"
  bakery-panel: "목록 440px, 가게 정보 카드 390px"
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

시안: [Crumbly 화면 개편 시안](https://claude.ai/artifact/AL6DGLd9EXNt2kqNzRTJqR)의 "구석구석 토큰 적용" 페이지. 코스 찾기, 빵집 찾기, 커뮤니티는 그 뒤에 새로 정해서 코드가 기준이다 (공유를 켜기 전에는 만든 사람만 볼 수 있다). 화면 구성은 한국관광공사 대한민국 구석구석을 참고했고, 색은 Crumbly 로고의 갈색에서 시작했다.

## 기준 파일과 화면 범위

- 색, 모서리, 그림자: `shared/styles/variables.css`
- 기본 요소: `shared/styles/global.css`
- 본문 폭처럼 컴포넌트로 만들 만큼 크지 않은 클래스: `shared/styles/utilities.css`
- 공통 컴포넌트: `shared/components/`
- 헤더와 화면 틀: `app/layouts/`
- 화면 하나에서만 쓰는 스타일: 그 화면이나 컴포넌트의 `*.module.css`

| 화면 | 폴더 | 라우트 |
| --- | --- | --- |
| 코스 찾기(홈) | `pages/course-home` | `/` |
| 코스 상세 | `pages/course-detail` | `/course/:courseId` |
| 빵집 찾기 | `pages/bakery-list` | `/bakery-explore` |
| 빵집 상세 | `pages/bakery-detail` | `/bakery-detail/:bakeryId` |
| 커뮤니티 | `pages/community` | `/community` |
| 글 상세 | `pages/post-detail` | `/user/:userId/feed/:postId` |
| 글쓰기·수정 | `pages/post-write` | `/community/write`, `/user/:userId/feed/:postId/edit` |
| 코스 만들기 | `pages/course-editor` | `/course/create`, `/course/my/:courseId/edit` |
| 마이페이지 | `pages/my-page`, `pages/my-follows`, `pages/my-favorites` | `/mypage`, `/mypage/follows`, `/mypage/favorites` |
| 프로필 수정 | `pages/profile-edit` | `/mypage/edit` |
| 다른 사람 | `pages/user` | `/user/:userId` |
| 관리자 페이지 | `pages/admin-*`, `app/layouts/AdminLayout` | `/admin`, `/admin/contents`, `/admin/replies`, `/admin/reports`, `/admin/bakeries`, `/admin/users`, `/admin/members` |
| 헤더 | `app/layouts/Header` | 관리자 페이지를 뺀 모든 화면 |

갈 코스 상세(`pages/plan-detail`), 로그인(`features/auth`, `pages/auth`)은 새 시안이 없어서 같은 토큰과 컴포넌트로 맞췄다. 오류 화면과 없는 주소 화면(`pages/error`)도 마찬가지다.

## 이름 붙인 규칙

- **갈색은 지금 상태, 초콜릿은 다음 행동**: 고른 탭, 방문 번호, 아이콘, 태그 글자는 `brand`다. 저장, 가져오기, 만들기처럼 앞으로 나아가는 버튼은 `primary`다. 두 색의 역할을 바꾸지 않는다.
- **크림색 구역으로 나누기**: 화면 위쪽의 프로필과 한 줄 소개, 요약, 빈 상태는 `surface-wash`로 칠한다. 카드를 여러 겹 겹치지 않는다.
- **번호는 하나로 이어지게**: 목록의 방문 번호와 지도 핀의 번호를 항상 맞춘다. 순서를 바꾸면 둘이 함께 바뀐다.
- **빵집의 대기는 평균으로**: 빵집 목록과 상세에는 리뷰에 적힌 대기시간의 평균을 적는다. 기다리지 않는 곳은 `no-wait` 초록이며 글자로도 적는다. 상세에는 기록이 몇 개인지 함께 적는다.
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

헤더는 화면 폭 전체를 쓴다. 왼쪽에 로고와 메뉴(코스 찾기, 빵집 찾기, 커뮤니티), 오른쪽에 검색, 담은 빵집, 알림, 내 프로필 그림을 둔다. 메뉴는 펼치지 않고 바로 화면으로 간다. 프로필 그림을 누르면 마이페이지와 로그아웃 메뉴가 펼쳐진다. 관리자에게는 "관리자 페이지"와 처리할 신고 수도 보인다. 지금 보는 메뉴는 갈색 글자와 아래 2px 선으로 표시한다.

코스 찾기와 빵집 찾기는 문장으로 조건을 고른다("전국에서 어떻게든 시간 상관없이 다녀올 빵지순례"). 문장 뒤에 배경색을 깔지 않는다. 고른 조건은 주소에 두어 링크로 보낼 수 있게 한다.

- 900px 이하: 두 단으로 나눈 화면을 한 단으로 바꾼다. 지도 화면은 지도가 위로 올라간다.
- 960px 이하: 코스 만들기, 프로필 수정의 오른쪽 칸이 아래로 내려간다.
- 640px 이하: 헤더 메뉴를 둘째 줄로 내리고 양 끝을 맞춘다. 본문 여백은 20px이다.

그림자는 떠 있는 것(`float`), 순위 카드(`card`), 헤더에만 쓴다. 코스 카드에는 그림자가 없다.

## Components

새 화면을 만들기 전에 `shared/components/`를 먼저 본다.

| 하는 일 | 컴포넌트 |
| --- | --- |
| 화면 제목, 소제목 | `PageHeader`, `SectionTitle`, `BackLink` |
| 누르기 | `Button`, `ButtonLink`, `IconButton`, `PhotoButton`, `CopyLinkButton`, `LikeButton`, `CommentLikeButton` |
| 하나 고르기 | `ChipGroup`(알약), `Tabs`(목록 바꾸기), `SortButtons`(정렬, 상태), `RadioList`(이름이 길어 하나씩 읽고 고를 때), `Dropdown`(펼쳐서 고르기) |
| 여러 개 고르기 | `ChoiceGrid`(빵 종류), `TraitPicker`(특징 태그), `TagInput`(직접 적는 태그) |
| 입력 | `Field`, `TextField`, `TextArea`, `SearchField` |
| 보여주기 | `TallyBars`(몇 명이 골랐는지 견주는 막대), `Cover`(사진 또는 식빵), `Avatar`, `Tag`, `HashTags`, `StepNumber`, `ViewLikeCount`, `ResultCount` |
| 글 쓰고 보기 | `ArticleHead`(상세의 제목과 쓴 사람), `Composer`, `PostItem`, `EditablePost`(내 글이면 수정하고 삭제하기) (댓글과 리뷰) |
| 상태 | `EmptyState`, `PageStatus`, `Notice`(화면 위쪽의 안내), `Badge`(상태 알약), `CountBadge`(처리할 일의 수) |
| 여러 줄 견주기 | `DataTable`, `Pagination` |
| 지도, 창 | `MapView`, `LocationPicker`(지도에서 한 자리 고르기), `Modal`, `ConfirmDialog` |
| 조건 고르기 | `Finder`(문장으로 고르기) |
| 떠 있는 버튼, 더 보기 메뉴 | `FloatingAction`, `MoreMenu` |

코스와 빵집 모양은 `features/`에 있다. 코스 카드는 대표 사진을 넣은 `RouteCard`, 실제 길을 그린 지도는 `RouteMap`, 지도와 순서 카드는 `StopExplorer`, 빵집은 `BakeryRow`와 `BakeryCard`, 빵집 정보 조각은 `BreadTile`(사진 자리의 빵 그림), `BakeryInfo`, `BakeryActions`, `BreadTally`, 사람은 `ProfileHero`와 `PersonRow`, 글은 `PostGrid`와 `PostCard`를 쓴다.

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

가게의 좋은 점은 빵의 특징과 따로 여섯 개 중 세 개까지 고른다(`features/bakery/shopPoints.ts`). DB에는 글자가 아니라 정해진 코드(`ShopPoint`)로 저장한다.

재료·식이는 먹어본 사람이 고른 정보라 틀릴 수 있다. 리뷰에서는 알레르기가 있으면 가게에 확인하라는 안내를 항상 함께 보여준다.

### 코스

- 대표 사진이 없으면 모든 코스에 크림색 바탕의 같은 식빵을 쓴다.
- 갈 코스 상세에서 지도 핀이나 순서 카드를 누르면 아래에 그 빵집의 동네와 다음 이동이 나온다. 지도의 선은 실제 길을 따라 실선으로 그린다. 길을 받지 못했거나 대중교통인 구간만 직선 점선으로 잇고, 실제 길과 다르다고 아래에 적는다.
- 코스 만들기는 커뮤니티 글쓰기와 같은 편집기(`features/editor`)를 쓴다. 왼쪽에 이동수단, 빵집, 코스 이야기를 위에서부터 두고, 오른쪽 지도는 글을 쓰는 동안 따라온다.
- 코스 상세는 왼쪽에서 글을 읽고 오른쪽에서 동선을 본다. 오른쪽 `RoutePanel` 카드에 지도, 걸리는 시간, 빵집 순서, 좋아요, 링크 복사, 가져오기를 모으고 글을 내려가면 따라온다. 휴대폰에서는 이름, 동선, 이야기, 댓글 순서이고 가져오기 버튼은 화면 아래에 늘 보인다.
- 사진은 올리기 전에 긴 변 1600px의 JPEG로 줄이며, 이때 촬영 위치도 지워진다.
- 카드의 동네는 두 곳까지 모두 적고, 세 곳부터는 "대전 중구 외 3개 지역"처럼 첫 빵집의 동네만 남긴다(`summarizePlaces`). "N곳"은 빵집 수로 읽히므로 동네를 셀 때 쓰지 않는다. 상세에는 모두 적는다.
- 여러 시·도를 지나는 코스는 지나는 곳 어디로 찾아도 나온다.
- 시간은 `describeMinutes`로 "약 1시간 5분"처럼 5분 단위로 올려서 적는다. 총 소요시간을 크게 보여주는 화면에는 무엇을 더한 시간인지(`ESTIMATE_NOTE`) 함께 적는다.
- 이동수단은 코스의 대표 하나를 고르고, 필요한 구간만 따로 바꾼다. 대표를 바꾸면 따로 바꾸지 않은 구간만 따라간다.
- 가져온 코스는 만들 때와 공개한 뒤 모두 `CourseSource`로 원본을 밝힌다. 원본이 비공개가 되거나 지워지면 적지 않는다.
- 코스 상세의 주된 버튼은 "이 코스 가져오기"다. 내 코스에는 이 버튼 대신 작성자 줄의 `⋯` 메뉴에 수정과 삭제를 둔다.
- 코스를 지울 때는 `ConfirmDialog`로 한 번 더 묻는다.
- 공개 범위는 `등록하기`를 누른 뒤 창에서 고른다. 빵집이 두 곳 이상이어야 공개할 수 있으며, 안 될 때는 이유를 적는다.

### 빵집

- 목록 한 줄에는 이름, 동네, 별점, 리뷰 수, 찜, 담기를 둔다. 리뷰가 없으면 "별점 없음"이라고 적는다.
- 목록의 줄이나 지도의 핀을 누르면 화면을 옮기지 않고 지도 위에 가게 정보 카드(`BakeryPanel`)를 연다. PC에서는 지도 왼쪽에, 휴대폰에서는 화면 아래에서 58%까지 올라온다. 핀이 카드에 가려지면 보이는 자리로 지도를 옮긴다. 닫기, Esc, 조건을 바꿔 목록에서 빠질 때 닫힌다.
- 카드와 상세의 "이런 점이 좋았어요"는 리뷰에서 고른 빵의 특징과 가게의 좋은 점을 `TallyBars`로 보여준다. 카드에서는 한 목록에 섞고, 상세에서는 빵과 가게로 나눈다. 리뷰가 없으면 빈 통계 대신 첫 리뷰를 부탁한다.
- 상세는 왼쪽에 좋은 점, 이 빵집이 들어간 코스, 리뷰를 두고, 오른쪽 카드(`BakerySideCard`)에 지도, 연락처, 찜, 담기를 모은다. 휴대폰에서는 찜과 담기가 화면 아래에 늘 보이고, 리뷰를 쓰는 동안에는 카드 안으로 돌아간다.
- 가게 사진이 거의 없어서, 사진 자리에는 그 빵집에서 가장 많이 먹은 빵을 작게 그린다(`BreadTile`).
- 별은 찜이고 마이페이지의 찜한 가게에 모인다. 가방은 담기이고 헤더의 담은 빵집에 모여 코스 만들기로 이어진다. 담기는 로그인하지 않아도 되며 이 탭에만 저장된다.
- 지도를 옮기면 목록도 지금 보이는 지역으로 바뀐다. 가까운 핀은 개수가 적힌 동그라미로 묶는다.
- 전국이 보일 때는 시·도마다 몇 곳인지만 동그라미로 보여주고, 누르면 그 지역의 빵집을 보여준다. 전국은 빵집이 너무 많아서 한 번에 받지 않는다. 동그라미는 그 시·도의 땅 위에 놓고, 멀리서 봐서 겹칠 때만 화면에서 조금 밀어낸다(`spreadPins`).
- 공공데이터에는 메뉴가 없다. 빵 종류 필터는 사람들이 리뷰에서 고른 빵으로만 거르고, 기록이 없는 빵집은 나오지 않는다.

### 사람

닉네임을 누르면 `/user/:userId`로 간다. 프로필 그림, 소개, 좋아하는 빵, 취향 태그, 팔로워·팔로잉 수를 위에 두고, 아래에 코스와 피드를 탭으로 나눈다. 마이페이지도 같은 모양이며 나만 보는 코스까지 보여준다.

팔로워, 팔로잉, 찜한 가게는 테두리 없이 `ProfileStats` 글자로 적고, 마이페이지에서 누르면 목록 화면으로 간다. 피드는 그 사람이 쓴 글이며 자기 피드에서만 쓰고 고칠 수 있다.

프로필 그림은 빵 그림 여섯 개나 직접 올린 사진 중에서 고른다. 탈퇴하기는 프로필 수정 화면 맨 아래에 두고 한 번 더 묻는다.

다른 사람에게는 이메일, 갈 코스, 나만 보는 코스를 보여주지 않는다.

팔로우를 취소한 사람은 잘못 눌렀을 때 되돌릴 수 있게, 목록을 다시 열 때까지 남긴다.

### 커뮤니티와 글

- 목록에는 제목과 본문을 함께 보여준다. 글의 대표 사진을 위쪽에 두고, 없으면 코스와 똑같이 크림색 바탕의 식빵을 둔다.
- 글 상세는 왼쪽에 글, 오른쪽에 댓글만 둔다. 댓글 칸은 글을 내려가면 따라오고, 좋아요와 링크 복사는 글 끝에 둔다. 코스와 글 상세의 맨 위는 `ArticleHead`로 똑같이 제목, 쓴 사람 순서다. 내 글의 수정과 삭제는 `⋯` 메뉴에 있다.
- 글쓰기는 블로그처럼 화면 전체에서 한다. 위에서부터 제목, 본문, 대표 사진이고, 꾸미기 도구는 본문 바로 위에 두고 글을 내려가면 따라온다. 나가기와 등록 버튼은 요약과 함께 화면 아래에 늘 보인다.
- 대표 사진은 목록 카드에만 쓰고 글과 코스 상세에는 보여주지 않는다. 상세에 보여줄 사진은 본문에 넣는다.
- 본문 사이에 사진을 넣는다. 버튼, 붙여넣기, 끌어다 놓기로 넣고 글 하나에 30장까지다. 본문에는 주소가 아니라 올린 사진의 번호만 저장한다.
- 쓰던 글이 있으면 화면을 나가기 전에 한 번 더 묻는다. 제목은 필수이고 50자, 본문은 10,000자까지다. 링크 다섯 개와 내가 공개한 코스 하나를 붙일 수 있다.
- 서식은 HTML이 아니라 Tiptap의 JSON으로 저장하고, 같은 확장(`features/editor/components/RichText`)으로 다시 그린다. HTML을 화면에 바로 넣지 않으므로 글에 스크립트가 섞여도 실행되지 않는다.
- 편집기는 크기가 커서 글을 쓰거나 읽을 때만 내려받는다.

### 댓글과 리뷰

오른쪽 위에 `⋯` 메뉴를 둔다. 내가 쓴 글에는 "수정"과 "삭제", 다른 사람이 쓴 글에는 "신고하기"를 넣는다. 삭제는 빨간 글자로 적는다. 고칠 때는 프로필과 이름은 두고 글 자리만 `Composer`로 바꾸며, 고친 글에는 날짜 옆에 "수정됨"을 적는다. 지울 때는 `ConfirmDialog`로 한 번 더 묻는다.

댓글의 좋아요는 글 아래 왼쪽 선에 맞춘 작은 하트다. 0개면 숫자 대신 "좋아요"라고 적고, 누르면 갈색으로 채운다. 정렬은 댓글 제목의 오른쪽에 둔다.

리뷰는 별점 평균과 분포를 먼저 보여주고 다섯 개씩 편다. 쓰는 칸은 별을 누른 뒤에 펴서 다른 사람의 리뷰를 밀어내지 않게 한다.

리뷰는 한 사람이 빵집마다 하나만 쓴다. 이미 썼으면 쓰는 칸 대신 내 리뷰에서 고칠 수 있다고 알려준다.

### 신고와 숨긴 글

- 신고는 자주 쓰지 않으므로 버튼을 꺼내 두지 않고 `⋯` 메뉴(`ReportMenu`)에 넣는다. 이미 신고했으면 "신고했어요"로 바꾸고 누를 수 없게 한다.
- 신고 창은 무엇을 신고하는지 먼저 보여준다. 이유를 골라야 보낼 수 있고, "그 밖의 이유"일 때만 내용을 꼭 받는다.
- 관리자가 숨긴 글은 쓴 사람에게만 보인다. 글과 코스는 `Notice`로, 댓글과 리뷰는 닉네임 옆의 빨간 글자로 숨겨졌다고 알린다.
- 이용이 제한된 회원에게는 헤더 아래에 기간과 이유를 `Notice`로 보여준다.

### 관리자 페이지

- 헤더 대신 왼쪽 메뉴(`AdminLayout`)를 쓴다. 900px 아래에서는 메뉴가 위로 올라가고 옆으로 밀어서 본다.
- 목록은 `DataTable`로 그린다. 좁은 화면에서는 표만 옆으로 민다.
- 글을 지우지 않고 숨긴다. 숨길 때는 늘 `HideDialog`로 이유를 받고, 되돌릴 때는 바로 되돌린다.
- 되돌릴 수 없는 일(빵집 합치기)과 권한을 바꾸는 일은 `ConfirmDialog`로 한 번 더 묻는다.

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
| 코스 저장하기 | 제출 |

방문 스탬프와 방문 인증은 현재 제품 범위에 포함하지 않는다.

## Accessibility

- 초점 테두리는 `brand` 3px, 간격 2px이다. 없애지 않는다.
- 누르는 영역은 44px 이상이다. 640px 이하의 코스 순서 버튼만 폭이 38px이다.
- 고른 상태는 `aria-pressed`로 알리고 스타일도 이 속성에 맞춰 준다. 색과 함께 채운 아이콘, 밑줄, 글자 중 하나를 같이 바꾼다.
- 아이콘만 있는 버튼에는 대상 이름을 넣는다. 예: "골목식빵 담기".
- 장식인 빵 그림과 사진은 `alt=""`로 둔다.
- 움직임은 상태 변화에만 쓰고 `prefers-reduced-motion`을 따른다.

## 문서 유지 방법

토큰이나 공통 컴포넌트를 바꾸면 이 문서와 `variables.css`를 같은 변경에서 고친다. 화면 하나에서만 쓰는 값은 공통 규칙으로 적지 않는다.
