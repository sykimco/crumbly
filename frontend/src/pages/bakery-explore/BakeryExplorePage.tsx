import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getBakeries } from "../../features/bakery/api";
import type { BakerySummary } from "../../features/bakery/types";
import styles from "./BakeryExplorePage.module.css";
import BakeryCard from "../../shared/components/BakeryCard/BakeryCard";

function BakeryExplorePage() {
  const [bakeries, setBakeries] = useState<BakerySummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadBakeries() {
      try {
        setBakeries(await getBakeries(controller.signal));
      } catch {
        if (!controller.signal.aborted) {
          setError("빵집 목록을 불러오지 못했습니다.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadBakeries();

    return () => controller.abort();
  }, []);

  return (
    <div className={styles.explorePage}>
      <section className={styles.searchArea}>
        <h1>빵집 탐색</h1>
        <p>대전의 다양한 빵집을 찾아보세요.</p>

        <div className={styles.searchBox}>
          <input type="text" placeholder="빵집 이름을 검색해보세요" />
          <button type="button">검색</button>
        </div>
      </section>

      <section className={styles.filterArea}>
        <button type="button">#유명한</button>
        <button type="button">#신상</button>
        <button type="button">#비건</button>
        <button type="button">#로컬추천</button>
        <button type="button">#단과자</button>
      </section>

      <section className={styles.contentArea}>
        <div className={styles.bakeryArea}>
          <h2>빵집 목록</h2>

          {isLoading && <p role="status">불러오는 중...</p>}
          {error && <p role="alert">{error}</p>}
          {!isLoading && !error && bakeries.length === 0 && (
            <p>등록된 빵집이 없습니다.</p>
          )}

          <div className={styles.bakeryList}>
            {bakeries.map((bakery) => (
              <Link key={bakery.bakeryId} to={`/bakery-detail/${bakery.bakeryId}`}>
                <BakeryCard name={bakery.name} description={bakery.address} />
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.mapArea}>지도 영역</div>
      </section>
    </div>
  );
}

export default BakeryExplorePage;
