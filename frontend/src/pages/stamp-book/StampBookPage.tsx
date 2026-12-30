import styles from "./StampBookPage.module.css";
import StampItem from "./components/StampItem/StampItem";
import RegionFilter from "./components/RegionFilter/RegionFilter";
import StampDetail from "./components/StampDetail/StampDetail";

function StampBookPage() {
  return (
    <div className={styles.stampBookPage}>
      <section className={styles.stampHeader}>
        <div className={styles.titleArea}>
          <span>스탬프북</span>
          <h1>나의 Crumbly 스탬프북</h1>
          <p>대전의 빵집을 하나씩 방문해 나만의 도감을 완성해보세요.</p>
          <p>방문할수록 새로운 스탬프가 하나씩 채워져요!</p>
        </div>

        <div className={styles.statusArea}>
          <h2>나의 수집 현황</h2>

          <div>
            <strong>18 / 45</strong>
            <span> 개 수집 중</span>
          </div>

          <div className={styles.progressBar}>
            진행률 66%
          </div>
        </div>
      </section>

      <section className={styles.filterArea}>
        <div className={styles.regionList}>
          <RegionFilter name="전체" count={45} />
          <RegionFilter name="중구" count={8} />
          <RegionFilter name="서구" count={7} />
          <RegionFilter name="유성구" count={6} />
          <RegionFilter name="동구" count={5} />
          <RegionFilter name="대덕구" count={4} />
        </div>

        <select>
          <option>최신순</option>
        </select>
      </section>

      <section className={styles.stampContent}>
        <StampDetail />

        <div className={styles.stampCollection}>
          <div className={styles.collectionHeader}>
            <h2>도감</h2>
            <span>달성률 66% (18 / 45)</span>
          </div>

          <div className={styles.stampGrid}>
            {Array.from({ length: 45 }, (_, index) => (
              <StampItem
                key={index}
                collected={index < 18}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default StampBookPage;