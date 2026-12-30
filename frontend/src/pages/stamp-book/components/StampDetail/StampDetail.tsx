import styles from "./StampDetail.module.css";

function StampDetail() {
  return (
    <div className={styles.bakeryInfo}>
      <div className={styles.selectedStamp}>
        선택한 도감 PNG
      </div>

      <h2>성심당 본점</h2>

      <div className={styles.bakeryTags}>
        <span>중구</span>
        <span>대표 빵집</span>
        <span>방문일 2026.08.10</span>
      </div>

      <p className={styles.bakeryDescription}>
        대전을 대표하는 빵집!
      </p>

      <button
        type="button"
        className={styles.completeButton}
      >
        스탬프 획득 완료!
      </button>
    </div>
  );
}

export default StampDetail;