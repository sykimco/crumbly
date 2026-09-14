import styles from "./ReviewPage.module.css";
import ReviewCard from "./components/ReviewCard/ReviewCard";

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
        <ReviewCard
          profile="LE"
          name="이성연"
          date="2026년 9월 12일"
          rating="★★★★★"
          content="리뷰 내용"
          hasImage={true}
        />

        <ReviewCard
          profile="이"
          name="이윤재"
          date="2026년 9월 10일"
          rating="★★★★☆"
          content="리뷰 내용"
        />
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