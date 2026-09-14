import styles from "./ReviewPage.module.css";

function ReviewPage() {
  return (
    <div className={styles.reviewPage}>
      <section className={styles.reviewHeader}>
        <div>
          <p className={styles.categoryText}>리뷰 및 평가</p>
          <h1>성심당 본점</h1>

          <div className={styles.summaryInfo}>
            <span>★ 4.8</span>
            <span>리뷰 1,284</span>
          </div>
        </div>

        <button type="button" className={styles.writeButton}>
          리뷰 작성하기
        </button>
      </section>

      <section className={styles.photoArea}>
        <h2>방문자 사진 모아보기</h2>

        <div className={styles.photoList}>
          <div className={styles.photoItem}>이미지</div>
          <div className={styles.photoItem}>이미지</div>
          <div className={styles.photoItem}>이미지</div>
          <div className={styles.photoItem}>이미지</div>
        </div>
      </section>

      <section className={styles.tagArea}>
        <button type="button">최신순</button>
        <button type="button">별점 높은순</button>
        <button type="button">사진 리뷰만</button>
      </section>

      <section className={styles.reviewList}>
        <div className={styles.reviewCard}>
          <div className={styles.reviewTop}>
            <div className={styles.userInfo}>
              <div className={styles.profile}>LE</div>

              <div>
                <strong>이성연</strong>
                <p>2026년 9월 12일</p>
              </div>
            </div>

            <span className={styles.rating}>★★★★★</span>
          </div>

          <p className={styles.reviewText}>
            리뷰 내용
          </p>

          <div className={styles.reviewImage}>
            이미지
          </div>
        </div>

        <div className={styles.reviewCard}>
          <div className={styles.reviewTop}>
            <div className={styles.userInfo}>
              <div className={styles.profile}>이</div>

              <div>
                <strong>이윤재</strong>
                <p>2026년 9월 10일</p>
              </div>
            </div>

            <span className={styles.rating}>★★★★☆</span>
          </div>

          <p className={styles.reviewText}>
            리뷰 내용
          </p>
        </div>
      </section>

      <div className={styles.moreButtonArea}>
        <button type="button" className={styles.moreButton}>
          더 많은 리뷰 보기
        </button>
      </div>
    </div>
  );
}

export default ReviewPage;