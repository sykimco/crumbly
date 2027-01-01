# Contributing Guide

Crumbly의 로컬 개발 환경과 변경 작업 규칙입니다. 제품 기능과 실행 방법은 [README.md](README.md), 저장소 전체 작업 기준은 [AGENTS.md](AGENTS.md)를 참고하세요.

## 개발 환경

| 도구 | 기준 |
| --- | --- |
| Node.js | 22.x |
| npm | 10.x |
| Java | 17 |
| MySQL | 8.0.x |
| 로컬 컨테이너 실행 | Docker Desktop과 Docker Compose |

프런트엔드는 React, TypeScript, Vite를 사용합니다. 백엔드는 Spring Boot, Spring Security OAuth2, Spring Data JPA, MySQL, Flyway를 사용합니다. 백엔드 명령은 저장소의 Gradle Wrapper로 실행하세요.

## 로컬 실행

### Docker Compose로 백엔드와 DB 실행

저장소 루트의 `.env`에 아래 값을 설정합니다. `CRUMBLY_DB_PASSWORD`는 필수입니다. Google 로그인을 사용하려면 Google OAuth 설정도 필요합니다. 공공데이터와 TMAP 키는 해당 기능을 사용할 때 설정합니다.

```dotenv
CRUMBLY_DB_PASSWORD=로컬_DB_비밀번호
SPRING_PROFILES_ACTIVE=google
GOOGLE_CLIENT_ID=Google_Client_ID
GOOGLE_CLIENT_SECRET=Google_Client_Secret
PUBLIC_BAKERY_API_KEY=공공데이터_Decoding_인증키
TMAP_APP_KEY=TMAP_앱키
CRUMBLY_ADMIN_EMAILS=첫_관리자의_Google_이메일
```

프런트엔드 지도에 사용할 네이버 지도 Client ID는 `frontend/.env`에 설정합니다. `VITE_`로 시작하는 값은 브라우저에 공개되므로 Client Secret을 넣지 마세요.

```dotenv
VITE_NAVER_MAP_KEY=네이버_지도_Client_ID
```

저장소 루트에서 실행합니다.

```powershell
docker compose up --build -d
npm --prefix frontend ci
npm --prefix frontend run dev
```

웹 앱은 `http://localhost:5173`, 백엔드는 `http://127.0.0.1:8080`에서 열립니다. MySQL은 Compose 내부의 `db:3306`을 사용합니다. 백엔드 기동 시 Flyway가 마이그레이션을 적용하고 JPA가 스키마를 검증합니다. Vite는 `/api`, `/oauth2/authorization`, `/login/oauth2/code` 요청을 백엔드로 전달합니다.

### IDE에서 백엔드 직접 실행

컨테이너 대신 로컬 MySQL 8.0을 사용할 때는 `crumbly` 데이터베이스를 만들고 아래 환경변수를 IDE 실행 설정에 등록합니다. Compose의 `CRUMBLY_DB_PASSWORD`와 달리, 직접 실행하는 Spring 설정은 `DB_MYSQL_*` 변수를 읽습니다.

```sql
CREATE DATABASE IF NOT EXISTS crumbly CHARACTER SET utf8mb4;
```

```text
DB_MYSQL_URL=jdbc:mysql://127.0.0.1:3306/crumbly
DB_MYSQL_USERNAME=로컬_MySQL_사용자
DB_MYSQL_PASSWORD=로컬_MySQL_비밀번호
SPRING_PROFILES_ACTIVE=google
GOOGLE_CLIENT_ID=Google_Client_ID
GOOGLE_CLIENT_SECRET=Google_Client_Secret
```

```powershell
Set-Location backend
.\gradlew.bat bootRun
```

macOS 또는 Linux에서는 `./gradlew bootRun`을 사용합니다. 인증 정보, 비밀번호와 API 키는 커밋하거나 로그에 출력하지 마세요.

## 외부 연동 설정

### Google 로그인과 관리자

Google Cloud에서 OAuth 클라이언트 유형을 웹 애플리케이션으로 만들고 승인된 리디렉션 URI에 `http://localhost:5173/login/oauth2/code/google`을 등록합니다. 동의 화면이 테스트 상태라면 사용할 계정을 테스트 사용자로 추가하세요.

첫 관리자는 `CRUMBLY_ADMIN_EMAILS`에 Google 이메일을 지정합니다. 쉼표로 여러 이메일을 지정할 수 있습니다. Google이 확인한 이메일로 로그인할 때 관리자 권한이 등록됩니다. 이후 `/admin`에서 관리자를 추가하거나 해제할 수 있습니다. 관리 API는 `/api/admin/` 아래에 있으며 서버가 요청마다 DB의 관리자 권한을 확인합니다.

세션과 CSRF 토큰은 서버 응답을 기준으로 관리합니다. 오래된 CSRF 토큰으로 변경 요청이 403을 받으면 프런트엔드가 세션을 다시 조회하고 한 번만 재시도합니다. 인증과 권한 테스트를 위해 운영 코드의 보호 설정을 해제하지 마세요.

배포 환경에서는 `/api/`, `/oauth2/authorization/`, `/login/oauth2/code/`를 백엔드로 전달하고 `CRUMBLY_FRONTEND_URL` 및 Google 리디렉션 URI를 배포 주소에 맞춥니다.

### 전국 빵집 데이터

빵집은 공공데이터포털의 [제과점영업 조회서비스](https://www.data.go.kr/data/15155252/openapi.do)에서 수집합니다. 활용신청 후 받은 Decoding 인증키를 `PUBLIC_BAKERY_API_KEY`에 설정하세요. 키가 없으면 외부 수집을 실행하지 않습니다.

빵집이 없거나 대전 데이터만 저장된 경우, 또는 분리된 매장 데이터가 남아 있는 경우에는 백엔드 기동 후 동기화를 실행합니다. 이후 매일 한국 시간 04:30에 갱신합니다. 외부 요청이 실패해도 기존 빵집 데이터는 유지됩니다. 폐업한 매장은 코스와 리뷰에서 참조할 수 있도록 삭제하지 않고 `closed_at`으로 표시합니다. 수집 결과와 누락 사유는 관리자 화면에서 확인할 수 있습니다.

공공데이터에서 영업신고별로 나뉜 같은 매장은 `SplitBakeries`가 묶습니다. 프랜차이즈 여부는 `Franchise`의 이름 규칙으로 판정합니다. 지역 표기를 바꾸면 백엔드 `KoreanAddress`와 프런트엔드 `shared/lib/region.ts`를 함께 확인하세요.

### 지도와 경로

네이버 지도 Client ID는 `frontend/.env`의 `VITE_NAVER_MAP_KEY`에 설정합니다. 네이버 클라우드 플랫폼에서 로컬 웹 서비스 URL을 등록해야 합니다. 값을 변경한 뒤에는 Vite 개발 서버를 다시 시작하세요.

TMAP 앱 키는 `TMAP_APP_KEY`에 설정합니다. 실제 지도 경로는 도보와 자동차에서 조회합니다. 대중교통이나 키가 없는 경우에는 직선으로 연결합니다. 성공 경로는 서버 메모리에 12시간, 실패 또는 빈 경로는 10분간 보관합니다. 같은 경로의 동시 요청은 하나의 외부 요청 결과를 공유합니다. 코스의 예상 소요시간은 TMAP 응답이 아니라 서버의 `TravelTimeEstimator`가 계산해 저장합니다.

## 코드 구조와 변경 규칙

### 프런트엔드

```text
frontend/src/
├── app/       라우팅, 접근 제어, 레이아웃
├── pages/     URL 단위 화면과 화면 전용 컴포넌트
├── features/  빵집, 코스, 회원 등 도메인 기능
├── shared/    공용 UI, HTTP 설정, 유틸리티
├── assets/    정적 리소스
└── main.tsx
```

실제 URL은 `frontend/src/app/router.tsx`에서 확인하세요. HTTP 호출은 `frontend/src/shared/api/http.ts`를 사용합니다. 여러 화면이나 도메인에서 함께 쓰는 코드만 `shared/`에 둡니다. 화면 전용 컴포넌트는 해당 `pages/` 폴더에 둡니다. 실제 API 연동에서는 로딩, 빈 결과, 오류, 중복 제출을 처리하세요.

### 백엔드

기본 패키지는 `com.crumbly.backend`입니다. `auth`, `bakery`, `course`, `review`, `post`, `comment`, `user`, `content`, `notification`, `moderation`, `audit`, `dashboard`, `route`처럼 도메인별로 코드를 둡니다. 도메인 내부에는 필요한 경우에만 `controller`, `service`, `repository`, `entity`, `dto` 계층을 추가합니다.

컨트롤러는 HTTP 요청과 응답 및 입력 검증을, 서비스는 업무 규칙과 트랜잭션을 맡습니다. 요청 DTO의 사용자 ID를 권한 판단에 사용하지 말고 인증 정보와 저장된 데이터로 소유권을 확인하세요. 글과 코스를 읽는 API에서는 공개 범위와 숨김 상태를 확인하세요. 이용 제한된 회원의 쓰기 요청은 기존 `accounts.getWriter` 규칙을 따릅니다.

코스의 빵집 방문 순서처럼 함께 저장해야 하는 값은 같은 트랜잭션에서 처리합니다. 방문 스탬프와 다녀온 기록은 현재 제품 범위에서 사용하지 않습니다.

### Flyway 마이그레이션

스키마는 `backend/src/main/resources/db/migration/`의 Flyway SQL로 관리하며 JPA의 `ddl-auto=validate`를 유지합니다. 적용된 마이그레이션을 수정하지 말고, 변경이 필요하면 다음 버전의 파일을 추가하세요. 현재 저장소의 마지막 버전을 먼저 확인하고 파일명을 정합니다.

```text
V30__describe_schema_change.sql
```

기존 데이터에 마이그레이션이 적용되는 순서와 제약 조건을 고려하세요. 회원이 만든 자료를 담는 테이블을 추가하면 탈퇴 시 처리도 확인하세요.

## 테스트와 CI

프런트엔드 변경은 `frontend/`에서 검사합니다.

```powershell
npm ci
npm run lint
npm run build
```

백엔드 변경은 `backend/`에서 Gradle Wrapper로 테스트합니다.

```powershell
.\gradlew.bat test
```

macOS 또는 Linux에서는 `./gradlew test`를 사용합니다. DB 통합 테스트는 개발 DB와 분리된 빈 MySQL 8.0 DB에서 실행합니다. 실행 전에 `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`를 테스트 DB 접속 정보로 설정하세요. 테스트 프로필은 실제 Google, 공공데이터, TMAP API를 호출하지 않습니다. 새 테스트 메서드는 영어로 이름을 짓고 검증하는 동작을 드러내세요.

`.github/workflows/ci.yml`은 `main`과 `develop` 대상 PR, 두 브랜치의 push, 수동 실행에서 동작합니다. 백엔드는 MySQL 8.0 서비스에서 Flyway와 JUnit을 포함한 `clean build`를 실행합니다. 프런트엔드는 lockfile 기반 설치, ESLint, TypeScript 검사, 프로덕션 빌드를 실행합니다. 두 작업은 독립적으로 실행되며, 백엔드 테스트 결과와 빌드 로그를 Artifact로 남깁니다. k6 부하 테스트는 일반 CI에 포함하지 않습니다.

Docker 설정을 바꾸면 루트에서 `docker compose config --quiet`를 실행하고 기동 로그를 확인하세요. 기능 흐름을 변경했다면 저장 후 재조회, 다른 계정의 공개 코스 조회, 비공개 코스 접근 제한처럼 관련 시나리오를 직접 확인하세요.

## 브랜치와 PR

기능 브랜치는 최신 `main`에서 `<type>/<short-description>` 형식으로 만듭니다.

```powershell
git switch main
git pull --ff-only origin main
git switch -c feat/bakery-search
```

커밋 메시지는 영어 Conventional Commit 형식을 사용합니다. `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore` 중 변경 목적에 맞는 타입을 고르세요.

```text
feat: add bakery search filters
fix: avoid duplicate route requests
docs: update contributing guide
```

PR에는 변경 목적, 주요 변경사항, 테스트 결과, API와 DB 영향, 관련 이슈가 있다면 번호, 화면 변경 시 스크린샷을 적습니다. 리뷰와 CI를 확인한 뒤 `main`에 병합합니다. 미커밋 파일은 브랜치 전환 시 작업 폴더를 따라갈 수 있으므로, 여러 브랜치에서 동시에 작업할 때는 Git worktree로 작업 폴더를 분리하세요.
