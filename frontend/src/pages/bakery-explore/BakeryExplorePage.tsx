import styles from "./BakeryExplorePage.module.css";
import BakeryCard from "../../shared/components/BakeryCard/BakeryCard";
function BakeryExplorePage() {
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

          <div className={styles.bakeryList}>
               <BakeryCard
                  name="빵집 이름"
                  description="빵집 설명"
                  meta={
                    <>
                      <span>1.2km</span>
                      <span>★ 4.9</span>
                    </>
                  }
                />

                <BakeryCard
                  name="다른 빵집"
                  description="다른 빵집 설명"
                  meta={
                    <>
                      <span>3.5km</span>
                      <span>★ 4.7</span>
                    </>
                  }
                />
          </div>
        </div>

        <div className={styles.mapArea}>지도 영역</div>
      </section>
    </div>
  );
}

export default BakeryExplorePage;
