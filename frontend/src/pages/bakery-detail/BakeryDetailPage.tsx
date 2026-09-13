import styles from "./BakeryDetailPage.module.css";

function BakeryDetailPage() {
  return (
    <div className={styles.detailPage}>
      <section className={styles.mainArea}>
        <div className={styles.imageArea}>
          <div className={styles.mainImage}>
            이미지
          </div>

          <div className={styles.badgeList}>
            <span>#유명한</span>
            <span>#베이커리</span>
          </div>

          <h1>빵집 이름</h1>

          <div className={styles.summaryInfo}>
            <span>★ 4.8</span>
            <span>리뷰 2,451</span>
            <span>1.2km</span>
          </div>
        </div>

        <div className={styles.actionArea}>
          <div className={styles.actionButtons}>
            <button type="button">
              저장하기
            </button>

            <button type="button">
              공유하기
            </button>
          </div>

          <button
            type="button"
            className={styles.courseButton}
          >
            내 코스에 추가
          </button>

          <div className={styles.infoCard}>
            <h2>기본 정보</h2>

            <div className={styles.infoItem}>
              <strong>영업시간</strong>
              <span>08:00 - 22:00</span>
            </div>

            <div className={styles.infoItem}>
              <strong>전화번호</strong>
              <span>1588-8069</span>
            </div>

            <div className={styles.infoItem}>
              <strong>주소</strong>
              <span>대전광역시 중구 대종로480번길 15</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.reviewArea}>
        <div>
          <h2>리뷰</h2>
          <p>방문자들의 리뷰를 확인해보세요.</p>
        </div>

        <button
          type="button"
          className={styles.reviewButton}
        >
          리뷰 전체보기 &gt;
        </button>
      </section>
    </div>
  );
}

export default BakeryDetailPage;