# Crumbly

대전의 빵집을 탐색하고, 나만의 빵지순례 코스를 만들고 공유할 수 있는 서비스.

## 주요 기능
- 빵집 검색 및 탐색
- 빵집 상세 정보 조회
- 리뷰 작성
- 빵집 찜
- 방문 스탬프 수집
- 나만의 빵지순례 코스 생성
- 다른 사용자의 코스 탐색

## Tech Stack

### Frontend
- React
- TypeScript

### Backend
- Java
- Spring Boot
- Spring Data JPA

### Database
- MySQL
- Flyway

## Project Structure
```text
crumbly/
├─ frontend/
└─ backend/
```
## Frontend Structure
```text
src/
├─ app/       # 앱 설정 및 라우팅
├─ pages/     # URL 단위 페이지
├─ features/  # 도메인별 기능
├─ shared/    # 공통 컴포넌트 및 유틸
├─ assets/    # 이미지 및 정적 리소스
└─ main.tsx
```

## Development Environment

- Node.js 22.17.1
- npm 10.9.2
- Java 17.0.8 LTS
- MySQL 8.0.x

## Team
- 2인 팀 프로젝트