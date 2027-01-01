# Crumbly

## 1. 프로젝트 소개

Crumbly는 전국의 빵집을 찾아보고 나만의 빵지순례 코스를 만들어 공유하는 서비스입니다. 사용자는 빵집을 골라 방문 순서와 이동수단을 정하고 코스를 저장할 수 있습니다. 공개된 코스를 탐색하거나 내 코스로 가져와 다시 편집할 수 있고, 커뮤니티 글에 코스를 첨부해 경험을 나눌 수 있습니다.

핵심 흐름은 빵집 탐색, 코스 작성, 코스 공개, 공유 코스 탐색입니다. 빵집 리뷰와 찜, 커뮤니티 글, 댓글, 좋아요, 팔로우와 알림도 제공합니다.

### 저장소 구조

```text
.
├── frontend/          React, TypeScript, Vite 웹 앱
│   └── src/
│       ├── app/       라우팅과 앱 레이아웃
│       ├── pages/     화면
│       ├── features/  도메인 기능
│       └── shared/    공용 UI와 HTTP 설정
├── backend/           Spring Boot API, 테스트, Flyway 마이그레이션
├── compose.yaml       로컬 백엔드와 MySQL 실행 설정
├── DESIGN.md          화면 디자인 기준
├── CONTRIBUTING.md    개발 환경과 협업 규칙
└── AGENTS.md          저장소 작업 지침
```

## 2. 프로젝트 정보

### 기술 구성

| 영역 | 사용 기술 |
| --- | --- |
| 프런트엔드 | React 19, TypeScript, Vite, React Router, Axios, Tiptap, CSS Modules |
| 백엔드 | Java 17, Spring Boot 4.1.1, Spring Security OAuth2, Spring Data JPA |
| 데이터 | MySQL 8.0, Flyway |
| 지도와 경로 | 네이버 지도, TMAP 경로안내 API |
| 외부 데이터 | 행정안전부 제과점영업 조회서비스 |
| 검증 | JUnit, GitHub Actions, MySQL 통합 테스트 |

### 구현된 기능

| 영역 | 현재 동작 |
| --- | --- |
| 계정 | Google 가입과 로그인, 세션 확인, 로그아웃, 프로필 수정과 사진 등록, 회원 탈퇴 |
| 인증 보호 | 서버에서 소유권과 공개 범위를 확인하고, 오래된 CSRF 토큰으로 실패한 변경 요청은 새 토큰을 받은 뒤 한 번 재시도 |
| 빵집 | 전국 제과점 데이터 수집과 갱신, 지역과 이름 검색, 상세 조회, 리뷰, 찜 |
| 코스 | 빵집 선택과 순서 지정, 이동수단과 태그 설정, 예상 소요시간, 본문과 사진, 생성과 수정 및 삭제 |
| 코스 공유 | 공개 범위 설정, 지역과 이동수단별 탐색, 코스 가져오기, 좋아요와 댓글 |
| 커뮤니티 | 서식과 사진이 있는 글, 코스와 링크 첨부, 글 좋아요, 댓글, 팔로우한 사람의 글 조회 |
| 알림 | 글과 코스의 좋아요 및 댓글, 댓글 좋아요, 팔로우, 코스 가져오기 알림과 SSE 실시간 전달 |
| 운영 | 콘텐츠 신고와 숨김 및 복구, 이용 제한, 빵집 정보 수정과 중복 처리, 운영 현황과 관리자 처리 기록 |
| 지도 | 네이버 지도에서 빵집과 코스 표시, TMAP 도보와 자동차 경로 표시 |

댓글은 최신순 또는 좋아요순으로 볼 수 있습니다. 빵집 리뷰에는 별점, 빵 종류, 가게의 좋은 점, 대기시간과 글을 남길 수 있습니다.

공공데이터는 영업 중인 제과점을 기준으로 갱신합니다. 수집에 실패하면 기존 빵집 데이터를 유지하며, 폐업한 빵집도 기존 코스와 리뷰의 참조를 위해 DB에 남깁니다. 코스 예상 소요시간은 서버가 좌표와 이동수단으로 계산합니다. 지도에 표시할 실제 경로는 TMAP에서 가져오며, 조회에 실패하면 화면에서 직선으로 연결합니다.

### 로컬 실행

Node.js 22.x, npm 10.x, Docker Desktop이 필요합니다. 아래 명령은 저장소 루트의 PowerShell 기준입니다. 비밀값은 Git에 커밋하지 마세요.

루트 `.env`를 준비합니다. Google 로그인에는 Google Cloud에서 발급한 웹 애플리케이션용 Client ID와 Client Secret이 필요합니다. 공공데이터 키와 TMAP 키는 해당 기능을 사용할 때 설정합니다.

```dotenv
CRUMBLY_DB_PASSWORD=로컬_DB_비밀번호
SPRING_PROFILES_ACTIVE=google
GOOGLE_CLIENT_ID=Google_Client_ID
GOOGLE_CLIENT_SECRET=Google_Client_Secret
PUBLIC_BAKERY_API_KEY=공공데이터_Decoding_인증키
TMAP_APP_KEY=TMAP_앱키
CRUMBLY_ADMIN_EMAILS=첫_관리자의_Google_이메일
```

프런트엔드 지도에 사용할 네이버 지도 Client ID는 `frontend/.env`에 넣습니다.

```dotenv
VITE_NAVER_MAP_KEY=네이버_지도_Client_ID
```

```powershell
docker compose up --build -d
npm --prefix frontend ci
npm --prefix frontend run dev
```

| 대상 | 로컬 주소 |
| --- | --- |
| 웹 앱 | `http://localhost:5173` |
| 백엔드 API | `http://127.0.0.1:8080` |
| MySQL | Compose 내부 `db:3306` |

Vite는 `/api`, OAuth 시작 경로와 Google 로그인 콜백을 백엔드로 전달합니다. Google Cloud의 승인된 리디렉션 URI에는 `http://localhost:5173/login/oauth2/code/google`을 등록해야 합니다. Google 동의 화면이 테스트 상태라면 사용할 계정을 테스트 사용자로 추가하세요.

백엔드 기동 시 Flyway가 DB 마이그레이션을 적용합니다. 공공데이터 키가 설정되어 있고 빵집 데이터가 없으면 첫 수집을 시작합니다. 정기 동기화 시각은 매일 한국 시간 04:30입니다. `CRUMBLY_ADMIN_EMAILS`에 등록한 이메일로 Google 로그인하면 첫 관리자 권한을 받을 수 있습니다. 이후 관리자는 관리자 화면에서 추가하거나 해제할 수 있습니다.

API 키 없이 실행할 때의 동작과 IDE에서 백엔드를 실행하는 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

## 3. 프로젝트 결과물

### 주요 화면

| 화면 | 경로 |
| --- | --- |
| 코스 찾기 | `/` |
| 빵집 찾기와 상세 | `/bakery-explore`, `/bakery-detail/:bakeryId` |
| 코스 상세와 작성 | `/course/:courseId`, `/course/create` |
| 내 코스 상세와 수정 | `/course/my/:courseId`, `/course/my/:courseId/edit` |
| 커뮤니티와 글쓰기 | `/community`, `/community/write` |
| 글 상세와 수정 | `/posts/:postId`, `/user/:userId/feed/:postId/edit` |
| 프로필과 마이페이지 | `/user/:userId`, `/mypage`, `/mypage/edit`, `/mypage/follows`, `/mypage/favorites` |
| 관리자 | `/admin`, `/admin/contents`, `/admin/replies`, `/admin/reports`, `/admin/bakeries`, `/admin/users`, `/admin/members` |

관리자 화면은 관리자 계정에만 표시합니다. 관리 API는 화면 표시와 별개로 서버가 요청할 때마다 관리자 권한을 확인합니다.

### 빌드와 테스트

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build

Set-Location backend
.\gradlew.bat test
```

백엔드 통합 테스트에는 개발 DB와 분리된 MySQL 8.0이 필요합니다. `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`를 테스트 DB 접속 정보로 설정하세요. GitHub Actions는 `main`과 `develop`의 push 및 PR에서 백엔드와 프런트엔드를 독립적으로 검증하고, 백엔드 테스트 결과와 빌드 로그를 Artifact로 남깁니다. k6 부하 테스트는 일반 CI에 포함하지 않습니다.

## 4. Contribute

개발 환경, 브랜치와 커밋 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md)를 따릅니다. PR에는 변경 목적, 실행한 검증과 결과, API 또는 DB 영향, 화면 변경 시 스크린샷을 적습니다.

## 5. LICENSE

현재 저장소에 프로젝트 라이선스 파일은 없습니다.

## 6. 외부 리소스

| 리소스 | 사용처 | 출처 |
| --- | --- | --- |
| 제과점영업 조회서비스 | 전국 빵집 데이터 | [공공데이터포털](https://www.data.go.kr/data/15155252/openapi.do) |
| Google OAuth2 | 회원가입과 로그인 | [Google Cloud](https://console.cloud.google.com/apis/credentials) |
| 네이버 지도 | 지도와 위치 표시 | [네이버 클라우드 플랫폼](https://www.ncloud.com/product/applicationService/maps) |
| TMAP 경로안내 | 도보와 자동차 경로 표시 | [SK open API](https://openapi.sk.com/) |
