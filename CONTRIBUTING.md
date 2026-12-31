# Contributing Guide

Crumbly 프로젝트의 개발 환경과 협업 규칙을 정리합니다.

## Development Environment

- Node.js 22.x
- npm 10.x
- Java 17
- MySQL 8.0.x

패치 버전까지 완전히 같을 필요는 없지만, 위의 메이저 버전을 기준으로 개발합니다.

## Project Setup

### Frontend

```bash
cd frontend
npm ci
npm run dev
```

사용 가능한 명령어:

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

변경사항을 PR로 올리기 전에 다음 명령이 모두 성공해야 합니다.

```bash
npm run lint
npm run build
```

### Backend

Windows:

```bash
cd backend
.\gradlew.bat bootRun
```

macOS 또는 Linux:

```bash
cd backend
./gradlew bootRun
```

테스트:

```bash
.\gradlew.bat test
```

### 회귀 테스트와 CI

백엔드 통합 테스트는 개발 DB와 분리된 MySQL 8.0 데이터베이스를 사용합니다. 테스트 실행 전에 `TEST_DB_URL`, `TEST_DB_USERNAME`, `TEST_DB_PASSWORD`를 테스트 DB의 접속 정보로 설정하세요. `test` 프로필은 Google, 공공데이터, TMAP 인증키 없이 실행하며, 테스트 데이터는 각 테스트가 끝나면 롤백합니다. 빈 테스트 DB에는 Flyway V1부터 최신 버전까지 적용됩니다.

새 테스트 메서드 이름은 영어로 작성하고, 검증하는 동작이 드러나게 짓습니다.

GitHub Actions의 `Backend` 작업은 MySQL 8.0 서비스에서 `clean build`를 실행하고 테스트 결과와 빌드 로그를 Artifact로 남깁니다. `Frontend` 작업은 `npm ci`, lint, TypeScript 검사, 프로덕션 빌드를 독립적으로 실행합니다. 두 작업은 `main`과 `develop` 대상 PR, 두 브랜치의 push, 수동 실행에서 작동합니다. k6 부하 테스트는 이 CI에 포함하지 않습니다.

## Database Setup

로컬 MySQL에 `crumbly` 데이터베이스를 생성합니다.

```sql
CREATE DATABASE IF NOT EXISTS crumbly
CHARACTER SET utf8mb4;
```

다음 환경변수를 IDE 실행 설정 또는 운영체제 환경변수로 등록합니다.

```text
DB_MYSQL_URL=jdbc:mysql://127.0.0.1:3306/crumbly
DB_MYSQL_USERNAME=root
DB_MYSQL_PASSWORD=로컬_MySQL_비밀번호
```

비밀번호, 토큰, API 키는 Git에 커밋하지 않습니다.

## Google 로그인

Google Cloud에서 OAuth 클라이언트 유형을 **웹 애플리케이션**으로 만들고, 승인된 리디렉션 URI에 `http://localhost:5173/login/oauth2/code/google`을 등록합니다. Google 동의 화면이 테스트 상태라면 로그인할 계정을 테스트 사용자에 추가합니다.

프로젝트 루트에서 Google 로그인 프로필을 켜고 백엔드를 실행합니다.

```powershell
$env:SPRING_PROFILES_ACTIVE = 'google'
$env:GOOGLE_CLIENT_ID = 'Google OAuth Client ID'
$env:GOOGLE_CLIENT_SECRET = 'Google OAuth Client Secret'
$env:CRUMBLY_DB_PASSWORD = '로컬 MySQL 비밀번호'
docker compose up --build -d
```

다른 터미널에서 프런트엔드를 실행하고 `http://localhost:5173/login`을 엽니다. Vite가 OAuth 요청과 `/api` 요청을 백엔드로 전달합니다. 배포 환경에서도 `/oauth2/authorization/`, `/login/oauth2/code/`, `/api/`를 백엔드로 전달하고, `CRUMBLY_FRONTEND_URL` 및 Google 리디렉션 URI를 배포 주소에 맞춥니다.

## 전국 빵집 데이터

빵집은 공공데이터포털의 [행정안전부_식품_제과점영업 조회서비스](https://www.data.go.kr/data/15155252/openapi.do)에서 받아 DB에 저장합니다. 활용신청 후 **Decoding 인증키**를 프로젝트 루트의 `.env`에 넣습니다.

```text
PUBLIC_BAKERY_API_KEY=Decoding 인증키
```

- 받아 둔 빵집이 없거나 대전만 받아 둔 DB면 백엔드가 켜질 때 바로 받고, 그다음부터 매일 04:30(한국 시간)에 갱신합니다.
- 키가 없으면 빵집을 받지 않아 목록이 비어 있습니다.
- 목록에서 사라진 빵집은 지우지 않고 `closed_at`에 폐업을 확인한 시각을 적습니다. 코스와 리뷰가 빵집을 참조하기 때문입니다.
- 공공데이터는 영업신고마다 한 줄이라 한 매장이 `성심당 대전역점1`, `2`처럼 여러 줄로 나오기도 합니다. `SplitBakeries.java`가 숫자를 뺀 이름이 같은 곳 가운데 건물 주소가 같거나, 둘 다 번호가 붙고 200m 안에 있는 곳을 하나로 합칩니다.
- 프랜차이즈도 DB에는 저장하지만 목록에서는 뺍니다. 공공데이터에 프랜차이즈 여부가 없어 `Franchise.java`의 이름 목록으로 구분하며, 빼고 싶은 브랜드는 거기에 추가합니다.
- 결과는 백엔드 로그의 `빵집 동기화`로 확인합니다.

## 관리자

첫 관리자의 Google 이메일을 프로젝트 루트의 `.env`에 넣습니다. 여러 명이면 쉼표로 나눕니다.

```properties
CRUMBLY_ADMIN_EMAILS=first@example.com,second@example.com
```

- 이 이메일로 로그인할 때 관리자 권한을 받습니다. 이미 로그인했다면 로그아웃하고 다시 로그인하세요.
- 그다음부터는 관리자 페이지(`/admin`)에서 관리자를 추가하고 뺍니다. 환경변수에 적힌 관리자는 화면에서 뺄 수 없습니다.

## 예상 소요시간과 실제 길

코스의 예상 시간은 외부 API 없이 `TravelTimeEstimator.java`가 좌표로 계산해 DB에 저장합니다. 속력, 우회계수, 빵집마다 머무는 시간은 이 파일에서만 고칩니다. 고친 값은 새로 저장하는 코스에만 쓰이므로, 이미 저장된 코스까지 맞추려면 `V10__recalculate_course_minutes.sql`처럼 새 마이그레이션을 추가합니다. 머무는 시간을 바꾸면 화면 안내 문구인 `describe.ts`의 `ESTIMATE_NOTE`도 함께 고칩니다.

지도에 그리는 길은 [SK open API](https://openapi.sk.com)의 TMAP 경로안내에서 받습니다. 앱 키를 프로젝트 루트의 `.env`에 넣습니다.

```text
TMAP_APP_KEY=앱 키
```

- 도보와 자동차만 받습니다. 대중교통은 무료 한도가 하루 10건이라 직선으로 잇습니다.
- 약관에 따라 24시간 넘게 쓸 수 없으므로 DB에 저장하지 않고 서버 메모리에 12시간만 둡니다.
- 키가 없거나 요청에 실패하면 직선 점선으로 보이고, 다른 기능은 그대로 동작합니다.

## 네이버 지도

지도는 네이버 클라우드 플랫폼의 Maps(Dynamic Map)를 씁니다. Application의 Web 서비스 URL에 포트를 뺀 `http://localhost`를 등록하고, **Client ID**를 `frontend/.env`에 넣습니다. 값을 바꾸면 `npm run dev`를 다시 켭니다.

```text
VITE_NAVER_MAP_KEY=Client ID
```

`VITE_`로 시작하는 값은 브라우저에 공개되므로 Client Secret은 넣지 않습니다. 키가 없거나 등록한 주소와 다르면 지도 자리에 안내 문구가 나오고, 다른 기능은 그대로 동작합니다.

## Frontend Directory Convention


```text
src/
├─ app/       # 앱 설정 및 라우팅
├─ pages/     # URL 단위 페이지
├─ features/  # 도메인별 기능
├─ shared/    # 공통 컴포넌트 및 유틸
├─ assets/    # 이미지 및 정적 리소스
└─ main.tsx
```

### `app`

애플리케이션 전체 설정을 관리합니다.

예:

- `App.tsx`
- `main.tsx`
- 전역 CSS
- Router 및 Provider 설정

### `pages`

URL 하나에 대응하는 페이지 컴포넌트를 관리합니다.

예:

- `pages/home/HomePage.tsx`
- `pages/bakery/BakeryDetailPage.tsx`
- `pages/course/CourseCreatePage.tsx`

특정 페이지에서만 사용하는 작은 컴포넌트는 해당 페이지 폴더 안에 둡니다.

### `shared`

두 개 이상의 페이지나 도메인에서 공통으로 사용하는 코드를 관리합니다.

예:

- 공통 Button, Input, Modal
- 공통 Layout
- Axios 기본 설정
- 공통 Hook 및 Utility
- 전역 스타일

빵집, 코스, 회원처럼 특정 도메인에 종속된 코드를 무조건 `shared`에 넣지 않습니다.

## Backend Package Convention

백엔드는 도메인 기준으로 패키지를 구분합니다.

```text
com.crumbly.backend/
├─ common/
├─ config/
├─ auth/
├─ user/
├─ bakery/
├─ favorite/
├─ course/
└─ review/
```

각 도메인에는 필요한 경우 다음 패키지를 추가합니다.

```text
bakery/
├─ controller/
├─ service/
├─ repository/
├─ entity/
└─ dto/
```

사용하지 않는 빈 폴더는 미리 만들지 않습니다.

## Database Migration

데이터베이스 스키마 변경은 Flyway 마이그레이션으로 관리합니다.

경로:

```text
backend/src/main/resources/db/migration/
```

파일명:

```text
V1__create_user_table.sql
V2__create_bakery_table.sql
V3__add_bakery_location.sql
```

이미 다른 환경에서 실행된 마이그레이션 파일은 수정하지 않습니다. 변경이 필요하면 다음 버전의 마이그레이션 파일을 추가합니다.

## Branch Convention

`main` 브랜치에 직접 작업하지 않습니다.

브랜치 형식:

```text
<type>/<short-description>
```

예:

```text
feat/bakery-search
feat/course-create
fix/login-validation
refactor/bakery-service
docs/update-contributing-guide
```

브랜치는 최신 `main`에서 생성합니다.

```bash
git switch main
git pull origin main
git switch -c feat/bakery-search
```

## Commit Convention

커밋 메시지는 영어로 작성합니다.

형식:

```text
<type>: <description>
```

사용하는 타입:

- `feat`: 새로운 기능
- `fix`: 버그 수정
- `refactor`: 기능 변경 없는 구조 개선
- `style`: 코드 포맷 또는 스타일 변경
- `docs`: 문서 변경
- `test`: 테스트 추가 또는 수정
- `chore`: 환경 설정, 의존성 및 기타 작업

예:

```text
feat: add bakery search filters
fix: handle invalid login credentials
refactor: separate bakery API logic
docs: update database setup guide
chore: add React Router dependency
```

하나의 커밋에는 하나의 목적만 담습니다.

## Pull Request Convention

PR에는 다음 내용을 포함합니다.

- 변경 목적
- 주요 변경사항
- 테스트 방법 및 결과
- 관련 Issue
- 화면 변경이 있다면 스크린샷
- API 또는 DB 변경 여부

PR을 올리기 전에 확인합니다.

- [ ] 실행되지 않는 코드가 없는가?
- [ ] 불필요한 로그와 주석을 제거했는가?
- [ ] 비밀번호나 API 키가 포함되지 않았는가?
- [ ] Frontend lint와 build가 성공하는가?
- [ ] Backend test가 성공하는가?
- [ ] DB 변경이 있다면 Flyway 파일을 추가했는가?
- [ ] 담당자가 아닌 기능의 변경사항을 공유했는가?

PR은 다른 팀원의 검토와 승인을 받은 뒤 `main`에 병합합니다.
