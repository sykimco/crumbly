import { useEffect, useState } from "react";
import styles from "./HomePage.module.css";
import BakeryCard from "./components/BakeryCard/BakeryCard";
import CourseCard from "./components/CourseCard/CourseCard";
import { getBakeries } from "../../features/bakery/api";
import type { BakerySummary } from "../../features/bakery/types";

function HomePage() {
  const [bakeries, setBakeries] = useState<BakerySummary[]>([]);

  useEffect(() => {
    async function loadBakeries() {
      try {
        const data = await getBakeries();
        setBakeries(data);
      } catch (error) {
        console.error("빵집 목록 조회 실패:", error);
      }
    }

    loadBakeries();
  }, []);

  return (
    <div className={styles.homePage}>
      <section className={styles.hero}>
        <div className={styles.heroImage}></div>

        <div className={styles.heroContent}>
          <div className={styles.heroLogo}></div>

          <h1>작은 부스러기부터 시작해보세요</h1>
          <p>대전의 빵집을 발견하고 나만의 코스를 만들어보세요.</p>
        </div>
      </section>

      <section className={styles.recommended}>
        <h2>오늘의 추천 빵집</h2>
        <p>놓치면 후회할 엄선된 맛집들입니다.</p>

        <div className={styles.bakeryList}>
          {bakeries.slice(0, 2).map((bakery) => (
            <BakeryCard
              key={bakery.bakeryId}
              name={bakery.name}
              address={bakery.address}
              imageUrl={bakery.imageUrl}
            />
          ))}
        </div>
      </section>

      <section className={styles.popularCourses}>
        <h2>인기 빵지순례 코스</h2>
        <p>현지인들이 직접 구성한 검증된 코스들입니다.</p>

        <div className={styles.courseList}>
          <CourseCard />
          <CourseCard />
        </div>
      </section>
    </div>
  );
}

export default HomePage;