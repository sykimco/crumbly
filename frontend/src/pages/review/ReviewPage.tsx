import styles from "./ReviewPage.module.css";
import ReviewCard from "./components/ReviewCard/ReviewCard";
import ReviewPhotoGallery from "./components/ReviewPhotoGallery/ReviewPhotoGallery";
import ReviewFilter from "./components/ReviewFilter/ReviewFilter";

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

      <ReviewPhotoGallery />

      <section className={styles.tagArea}>
        <ReviewFilter label="최신순" />
        <ReviewFilter label="별점 높은순" />
        <ReviewFilter label="사진 리뷰만" />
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
