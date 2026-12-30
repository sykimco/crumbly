# Crumbly

## 1. 프로젝트 소개

Crumbly는 직접 다녀온 대전 빵지순례 코스를 공유하고, 다른 사람의 코스를 가져와 나만의 코스로 이어가는 빵지순례 커뮤니티입니다. 2인 팀으로 개발하고 있습니다.

대전에서 여러 빵집을 하루에 돌려는 사람은 어디를 갈지뿐 아니라 어떤 순서로 갈지도 정해야 합니다. 대기 시간이나 품절처럼 순서에 영향을 주는 정보는 먼저 다녀온 사람이 잘 압니다. Crumbly는 이 경험을 코스와 빵집별 팁으로 남기고, 다음 사람이 이어서 쓰게 하는 것을 목표로 합니다.

- 계획 코스는 나만 볼 수 있고, 다녀온 코스만 커뮤니티에 공개합니다.
- 공개된 코스는 내 코스로 가져와 수정할 수 있고, 원본 코스를 함께 표시합니다.
- 코스에는 빵집별 도착 시각, 대기 시간, 한 줄 팁을 남길 수 있습니다.

위 내용은 제품 목표입니다. 현재는 주요 화면과 DB 마이그레이션, Google 로그인, 빵집 목록·상세 조회가 연결되어 있고 코스 저장·공개는 개발 전입니다. 댓글, 빵집 찜, 리뷰, 방문 스탬프는 코스 공유가 완성된 뒤 이어서 개발합니다.

### 디렉토리 구조

```text
.
├── frontend/                  # React 웹 앱
│   └── src/
│       ├── app/               # 진입점, 라우터, 공통 레이아웃
│       ├── pages/             # 빵집, 코스, 리뷰, 계정 화면
│       ├── shared/            # 공용 컴포넌트, 스타일, Axios 설정
│       └── assets/            # 이미지와 아이콘
├── backend/                   # Spring Boot 앱
│   ├── Dockerfile             # 백엔드 컨테이너 빌드
│   └── src/
│       ├── main/java/         # 앱 진입점
│       ├── main/resources/    # 앱 설정과 Flyway 마이그레이션
│       └── test/              # Spring Boot 컨텍스트 테스트
├── compose.yaml               # 로컬 백엔드와 MySQL
├── AGENTS.md                  # 저장소 작업 지침
└── CONTRIBUTING.md            # 개발 환경과 협업 규칙
```

## 2. 프로젝트 정보

### 기술 및 사용 환경

| 영역 | 기술 |
| --- | --- |
| 프론트엔드 | React 19, TypeScript, Vite, React Router, Axios, CSS Modules |
| 백엔드 | Java 17, Spring Boot, Spring Data JPA, Spring Security, Gradle Wrapper |
| 데이터베이스 | MySQL 8.0, Flyway |
| 로컬 실행 | Docker Compose로 백엔드와 MySQL 실행, Vite로 웹 앱 실행 |

로컬 개발에는 Node.js 22.x와 npm 10.x를 사용합니다. 백엔드를 호스트에서 직접 실행하려면 Java 17과 MySQL 접속 설정이 필요합니다. 아래 명령은 Windows PowerShell 기준입니다.

### 설치 및 실행

Docker가 실행 중인 상태에서 프로젝트 루트에서 백엔드와 MySQL을 띄웁니다.

```powershell
$env:CRUMBLY_DB_PASSWORD = '로컬-개발용-비밀번호'
docker compose up --build -d
docker compose ps
```

백엔드가 시작될 때 Flyway가 MySQL에 DB 마이그레이션을 적용합니다. MySQL 데이터는 Docker 볼륨에 저장됩니다. Docker 없이 실행할 때는 [기여 가이드의 DB 설정](CONTRIBUTING.md#database-setup)을 참고하세요.

새 터미널에서 프로젝트 루트를 기준으로 프론트엔드를 실행합니다.

```powershell
Set-Location frontend
npm ci
npm run dev
```

| 접속 대상 | 주소 |
| --- | --- |
| 프론트엔드 | `http://localhost:5173` (기본값) |
| Spring Boot | `http://127.0.0.1:8080` |
| MySQL | Compose 내부 `db:3306` |

### 빌드 및 테스트

프론트엔드의 의존성을 설치한 뒤 프로젝트 루트에서 실행합니다.

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

백엔드 테스트는 MySQL 접속 환경변수를 준비한 뒤 실행합니다. macOS와 Linux에서는 `./gradlew test`를 사용합니다.

```powershell
Set-Location backend
.\gradlew.bat test
```

### 구현 목록

| 영역 | 현재 구현 | 연동할 기능 |
| --- | --- | --- |
| 계정 | Google 가입·로그인, 세션 확인과 로그아웃, 회원 화면 접근 제한, 마이페이지·프로필 편집 화면 | 프로필 저장, 추가 소셜 로그인 |
| 빵집 | 개발용 빵집 4곳의 목록·상세 API와 홈·탐색·상세 화면 연결, 검색 화면 | 실제 빵집 데이터, 검색·필터, 찜 저장 |
| 빵지순례 코스 | 코스 만들기, 내 코스 목록, 투어 화면 | 계획·다녀온 코스 저장과 수정, 빵집별 팁 기록 |
| 코스 커뮤니티 | 공유 코스 탐색 화면과 샘플 데이터 필터링 | 다녀온 코스 공개·비공개 처리, 공개 코스 조회, 코스 가져오기, 댓글 |
| 리뷰·스탬프 | 리뷰 목록·작성, 스탬프북 화면 | 리뷰 등록, 방문 인증, 스탬프 발급 |
| 데이터베이스 | 사용자, 빵집, 코스, 리뷰, 방문·스탬프, 소셜 계정의 Flyway 마이그레이션 | 각 도메인의 데이터 저장·조회 |

### 사용 예시

1. 홈에서 빵집 검색·탐색 화면과 빵집 상세 화면의 구성을 확인합니다.
2. 코스 만들기 화면에서 빵집 선택 영역, 방문 순서, 이동 수단 설정을 확인합니다.
3. 공유 코스 탐색 화면에서 지역과 카테고리 필터로 샘플 코스를 둘러봅니다.

## 3. 프로젝트 결과물

### 기능별 시연 화면

| 화면 | 확인할 항목 |
| --- | --- |
| 홈 (`/`) | 빵집과 추천 코스 카드 |
| 빵집 검색·탐색 (`/bakery-search`, `/bakery-explore`) | 검색 화면과 빵집 목록 |
| 빵집 상세 (`/bakery-detail/:bakeryId`) | 빵집 정보와 상세 페이지 구성 |
| 코스 만들기 (`/course/create`) | 빵집 선택, 방문 순서, 이동 수단을 설정하는 UI |
| 내 코스 (`/course/my`) | 내가 만든 코스 목록 화면 |
| 공유 코스 탐색 (`/course/explore`) | 샘플 공유 코스 목록과 필터 |
| 리뷰 (`/review`, `/review-create`) | 리뷰 목록과 작성 화면 |
| 스탬프북 (`/mypage/stamp`) | 지역 필터와 스탬프 상세 화면 |

코스 공유의 목표 흐름

```mermaid
flowchart LR
    A[공개 코스 탐색] --> B[내 코스로 가져오기]
    N[빵집 직접 선택] --> C[순서를 정해 계획 코스 저장]
    B --> C
    C --> D[빵지순례 다녀오기]
    D --> E[방문 날짜와 빵집별 팁 기록]
    E --> F[다녀온 코스 공개]
    F --> A
```

### 현재 구현에서 정리한 부분

- 빵집 탐색의 카드 마크업을 공용 `BakeryCard`로 옮겨 이름, 설명, 거리·평점 등을 같은 컴포넌트로 표시할 수 있게 했습니다. [공용 빵집 카드](frontend/src/shared/components/BakeryCard/BakeryCard.tsx)
- 공유 코스 탐색의 화면 구성과 필터를 샘플 데이터로 먼저 확인할 수 있게 구성했습니다. [공유 코스 탐색](frontend/src/pages/course/course-explore/CourseExplorePage.tsx)
- 사용자, 빵집, 코스, 리뷰, 방문·스탬프, 소셜 계정의 테이블 정의를 Flyway V1~V6로, 개발용 빵집 데이터를 V7로 나누어 관리합니다. [DB 마이그레이션](backend/src/main/resources/db/migration/)

## 4. Contribute

1. [CONTRIBUTING.md](CONTRIBUTING.md)의 개발 환경과 브랜치·커밋 규칙을 확인합니다.
2. 최신 `main`에서 작업 브랜치를 만들고 변경 범위에 해당하는 빌드나 테스트를 실행합니다.
3. PR에 변경 이유와 검증 결과를 적습니다. 화면이 바뀌면 스크린샷을 첨부하고, API나 DB가 바뀌면 영향 범위를 기록합니다.

## 5. LICENSE

저장소에 프로젝트 라이선스 파일이 아직 없습니다. 외부 라이브러리는 각 프로젝트의 라이선스를 따릅니다.

## 6. 외부 리소스

| 리소스 | 사용처 | 공식 문서 |
| --- | --- | --- |
| React Router | 페이지 라우팅 | [React Router](https://reactrouter.com/) |
| Vite | 프론트엔드 개발 서버와 빌드 | [Vite](https://vite.dev/) |
| Spring Boot | 백엔드 앱과 실행 환경 | [Spring Boot](https://spring.io/projects/spring-boot) |
| Flyway | DB 스키마 마이그레이션 | [Flyway](https://documentation.red-gate.com/flyway) |
