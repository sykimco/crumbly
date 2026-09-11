import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">

      {/* 메인 배너 */}
      <section className="hero">
        <div className="hero-image">
          {/* 메인 이미지 위치 */}
        </div>

        <div className="hero-content">

          {/* 메인 로고 */}
          <div className="hero-logo">
            {/* 로고 이미지 위치 */}
          </div>

          <h1>작은 부스러기부터 시작해보세요</h1>

          <p>
            대전의 빵집을 발견하고 나만의 코스를 만들어보세요.
          </p>

        </div>
      </section>

      {/* 오늘의 추천 빵집 */}
      <section className="recommended">
        <h2>오늘의 추천 빵집</h2>
        <p>놓치면 후회할 엄선된 맛집들입니다.</p>

        <div className="bakery-list">

          <article className="bakery-card">
            <div className="bakery-image">
              {/* 빵집 이미지 위치 */}
            </div>

            <h3>빵집 이름</h3>
            <p>빵집 위치</p>
          </article>

          <article className="bakery-card">
            <div className="bakery-image">
              {/* 빵집 이미지 위치 */}
            </div>

            <h3>빵집 이름</h3>
            <p>빵집 위치</p>
          </article>

        </div>
      </section>

      {/* 인기 빵지순례 코스 */}
      <section className="popular-courses">
        <h2>인기 빵지순례 코스</h2>
        <p>현지인들이 직접 구성한 검증된 코스들입니다.</p>

        <div className="course-list">

          <article className="course-card course-main">
            <div className="course-image">
              {/* 코스 이미지 위치 */}
            </div>

            <div className="course-info">
              <h3>코스 이름</h3>
              <p>
                대전의 인기 빵집을 둘러보는 추천 코스입니다.
              </p>
            </div>
          </article>

          <article className="course-card course-sub">
            <div className="course-image">
              {/* 코스 이미지 위치 */}
            </div>

            <div className="course-info">
              <h3>코스 이름</h3>
              <p>3개 빵집 · 2시간 소요</p>
            </div>
          </article>

        </div>
      </section>

    </div>
  );
}

export default HomePage;