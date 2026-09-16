import styles from "./StampBookPage.module.css";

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
          <div className={styles.progressBar}>진행률 66%</div>
        </div>
      </section>

      <section className={styles.filterArea}>
        <div className={styles.regionList}>
          <button type="button">전체 (45)</button>
          <button type="button">중구 (8)</button>
          <button type="button">서구 (7)</button>
          <button type="button">유성구 (6)</button>
          <button type="button">동구 (5)</button>
          <button type="button">대덕구 (4)</button>
        </div>

        <select>
          <option>최신순</option>
        </select>
      </section>

      <section className={styles.stampContent}>
        <div className={styles.bakeryInfo}>
          <div className={styles.selectedStamp}>선택한 도감 PNG</div>

          <h2>성심당 본점</h2>

          <div className={styles.bakeryTags}>
            <span>중구</span>
            <span>대표 빵집</span>
            <span>방문일 2026.08.10</span>
          </div>

          <p className={styles.bakeryDescription}>대전을 대표하는 빵집!</p>

          <button type="button" className={styles.completeButton}>
            스탬프 획득 완료!
          </button>
        </div>

        <div className={styles.stampCollection}>
          <div className={styles.collectionHeader}>
            <h2>도감</h2>
            <span>달성률 66% (18 / 45)</span>
          </div>

          <div className={styles.stampGrid}>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>

            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>

            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>
            <button type="button">PNG</button>

            <button type="button">?</button>
            <button type="button">?</button>
            <button type="button">?</button>
            <button type="button">?</button>
            <button type="button">?</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StampBookPage;
