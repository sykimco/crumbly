# Crumbly

## 1. 프로젝트 소개

Crumbly는 전국의 빵집을 찾아 빵지순례 코스를 만들고 공유하는 서비스입니다. 방문할 빵집과 순서, 이동수단을 정해 코스를 저장하고 공개할 수 있습니다. 다른 사람의 공개 코스를 내 코스로 가져와 편집하거나, 커뮤니티에 빵 이야기를 쓰고 코스를 첨부할 수 있습니다.

현재 Google 로그인, 빵집 데이터 수집, 검색, 리뷰, 코스 작성, 탐색, 커뮤니티 글, 댓글, 좋아요, 팔로우와 실시간 알림을 연결했습니다.

### 디렉터리 구조

```text
.
├── frontend/          # React, TypeScript, Vite 웹 앱
│   └── src/
│       ├── app/       # 라우팅과 레이아웃
│       ├── features/  # 인증, 빵집, 코스, 사용자 기능
│       ├── pages/     # 화면
│       └── shared/    # 공용 컴포넌트와 스타일
├── backend/           # Spring Boot API와 Flyway 마이그레이션
├── compose.yaml       # 백엔드와 MySQL 개발 환경
├── DESIGN.md          # 화면 디자인 기준
├── AGENTS.md          # 저장소 작업 지침
└── CONTRIBUTING.md    # 개발 환경과 협업 규칙
```

## 2. 프로젝트 정보

### 기술

| 영역 | 기술 |
| --- | --- |
| 프런트엔드 | React 19, TypeScript, Vite, React Router, Axios, Tiptap, CSS Modules, 네이버 지도 |
| 백엔드 | Java 17, Spring Boot 4.1.1, Spring Security OAuth2, Spring Data JPA |
| 데이터 | MySQL 8.0, Flyway, 행정안전부 제과점영업 API |
| 경로 표시 | TMAP 경로안내 API |

### 로컬 실행

Node.js 22.x, npm 10.x, Docker Desktop이 필요합니다. 아래 명령은 프로젝트 루트의 PowerShell 기준입니다. 환경변수 설정은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.

루트 `.env`에 DB 비밀번호와 Google OAuth 값을 넣습니다. 공공데이터와 TMAP 키를 설정하면 빵집 동기화와 지도 경로 조회를 사용할 수 있습니다. `frontend/.env`에는 네이버 지도 Client ID를 설정합니다.

```text
# 루트 .env
CRUMBLY_DB_PASSWORD=로컬_DB_비밀번호
SPRING_PROFILES_ACTIVE=google
GOOGLE_CLIENT_ID=Google_Client_ID
GOOGLE_CLIENT_SECRET=Google_Client_Secret
PUBLIC_BAKERY_API_KEY=공공데이터_Decoding_인증키
TMAP_APP_KEY=TMAP_앱키
CRUMBLY_ADMIN_EMAILS=첫_관리자의_Google_이메일
```

```text
# frontend/.env
VITE_NAVER_MAP_KEY=네이버_지도_Client_ID
```

```powershell
docker compose up --build -d
npm --prefix frontend ci
npm --prefix frontend run dev
```

| 대상 | 주소 |
| --- | --- |
| 웹 앱 | `http://localhost:5173` |
| 백엔드 | `http://127.0.0.1:8080` |
| MySQL | Compose 내부 `db:3306` |

Vite는 `/api`, OAuth 시작 경로와 Google 콜백 경로를 백엔드로 전달합니다. Google Cloud에는 `http://localhost:5173/login/oauth2/code/google`을 리디렉션 URI로 등록합니다. 백엔드 기동 시 Flyway가 스키마를 적용합니다. 공공데이터 빵집이 없으면 첫 동기화를 실행하고, 이후 매일 04:30(한국 시간)에 갱신합니다.

### 구현 현황

| 영역 | 현재 상태 |
| --- | --- |
| 계정 | Google 가입, 로그인, 세션 확인, 로그아웃, 회원 전용 경로, 프로필 조회, 수정, 프로필 사진, 탈퇴 |
| 빵집 | 전국 제과점 공공데이터 수집, 갱신, 지역별 목록, 상세 조회, 검색, 필터, 리뷰, 평균 대기시간, 찜과 마이페이지 찜 목록 |
| 코스 | 생성, 조회, 수정, 삭제, 빵집 방문 순서, 이동수단, 태그, 서식과 사진을 넣은 이야기, 예상 소요시간 |
| 코스 공유 | 작성 시 공개, 비공개 선택, 대표 사진, 지역, 이동수단, 시간별 탐색, 코스 가져오기, 좋아요, 링크 복사, 댓글 |
| 커뮤니티 | 서식과 사진을 넣은 글 작성, 수정, 삭제, 대표 사진, 코스와 링크 첨부, 글 좋아요, 댓글, 팔로우한 사람의 글 조회 |
| 소통, 알림 | 코스, 글 댓글 좋아요와 최신순, 좋아요순 정렬, 팔로우, 글, 코스, 댓글 좋아요와 댓글, 팔로우, 코스 가져오기 알림, SSE 실시간 전달, 읽음 처리 |
| 신고, 관리자 | 글, 코스, 댓글, 리뷰 신고, 숨김과 복구, 신고 처리, 이용 제한, 빵집 중복 합치기와 정보 수정, 관리자 권한, 처리 기록, 운영 현황 |
| 지도 | 네이버 지도에 빵집과 코스 표시, TMAP 도보, 자동차 경로 표시 |

공공데이터는 전국의 영업 중인 제과점을 대상으로 합니다. 주소나 좌표가 부족한 매장은 저장하지 않고, 폐업한 매장은 코스, 리뷰 참조를 위해 DB에 남깁니다. 외부 API 키가 없을 때의 화면 처리와 개발용 예시 코스 설정은 [개발 가이드](CONTRIBUTING.md)에 정리돼 있습니다.

### 빌드와 테스트

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
Set-Location backend
.\gradlew.bat test
```

백엔드 테스트 실행에는 Java 17과 테스트에 필요한 DB 접속 설정이 필요합니다.

## 3. 프로젝트 결과물

| 화면 | 경로 |
| --- | --- |
| 코스 찾기(홈) | `/` |
| 빵집 찾기, 상세 | `/bakery-explore`, `/bakery-detail/:bakeryId` |
| 커뮤니티, 글쓰기, 글 상세, 수정 | `/community`, `/community/write`, `/posts/:postId`, `/user/:userId/feed/:postId/edit` |
| 코스 상세 | `/course/:courseId` |
| 코스 만들기, 내 코스 상세, 수정 | `/course/create`, `/course/my/:courseId`, `/course/my/:courseId/edit` |
| 프로필, 마이페이지 | `/user/:userId`, `/mypage`, `/mypage/edit`, `/mypage/follows`, `/mypage/favorites` |

```mermaid
flowchart LR
    A[빵집 탐색] --> B[코스 작성과 저장]
    C[공개 코스 탐색] --> D[내 코스로 가져오기]
    D --> B
    B --> E[코스 공개]
    E --> C
    E --> F[댓글과 좋아요]
    F --> G[작성자에게 실시간 알림]
```

## 4. Contribute

[CONTRIBUTING.md](CONTRIBUTING.md)의 브랜치, 커밋 규칙을 따릅니다. PR에는 변경 목적, 실행한 테스트와 결과, API, DB 영향, 화면 변경 시 스크린샷을 적습니다.

## 5. LICENSE

저장소에 프로젝트 라이선스 파일은 아직 없습니다.

## 6. 외부 리소스

| 리소스 | 사용처 | 출처 |
| --- | --- | --- |
| 행정안전부 제과점영업 조회서비스 | 전국 빵집 데이터 | [공공데이터포털](https://www.data.go.kr/data/15155252/openapi.do) |
| 네이버 지도 | 지도와 위치 표시 | [네이버 클라우드 플랫폼](https://www.ncloud.com/product/applicationService/maps) |
| TMAP 경로안내 | 도보, 자동차 코스 경로 | [SK open API](https://openapi.sk.com/) |
