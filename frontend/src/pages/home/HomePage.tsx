import styles from "./HomePage.module.css";
import BakeryCard from "./components/BakeryCard/BakeryCard";

function HomePage() {
  return (
    <div className={styles.homePage}>
      <section className={styles.hero}>
        <div className={styles.heroImage}></div>

        <div className={styles.heroContent}>
          <div className={styles.heroLogo}></div>

          <h1>작은 부스러기부터 시작해보세요</h1>

          <p>
            대전의 빵집을 발견하고 나만의 코스를 만들어보세요.
          </p>
        </div>
      </section>

      <section className={styles.recommended}>
        <h2>오늘의 추천 빵집</h2>
        <p>놓치면 후회할 엄선된 맛집들입니다.</p>

        <div className={styles.bakeryList}>
          <BakeryCard />
          <BakeryCard />
        </div>
      </section>

      <section className={styles.popularCourses}>
        <h2>인기 빵지순례 코스</h2>
        <p>현지인들이 직접 구성한 검증된 코스들입니다.</p>

        <div className={styles.courseList}>
          <article className={`${styles.courseCard} ${styles.courseMain}`}>
            <div className={styles.courseImage}></div>

            <div className={styles.courseInfo}>
              <h3>코스 이름</h3>
              <p>
                대전의 인기 빵집을 둘러보는 추천 코스입니다.
              </p>
            </div>
          </article>

          <article className={`${styles.courseCard} ${styles.courseSub}`}>
            <div className={styles.courseImage}></div>

            <div className={styles.courseInfo}>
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