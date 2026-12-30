import styles from "./ReviewCreatePage.module.css";
import ReviewPhoto from "./components/ReviewPhoto/ReviewPhoto";
import ReviewTag from "./components/ReviewTag/ReviewTag";

function ReviewCreatePage() {
  return (
    <div className={styles.reviewCreatePage}>
      <section className={styles.pageHeader}>
        <span className={styles.badge}>빵집 이름</span>
        <h1>리뷰 작성하기</h1>
        <p>이 빵집은 어떠셨나요?</p>
      </section>

      <section className={styles.reviewForm}>
        <div className={styles.ratingArea}>
          <h2>어떤 점이 가장 좋았나요?</h2>

          <div className={styles.starList}>
            <button type="button">★</button>
            <button type="button">★</button>
            <button type="button">★</button>
            <button type="button">★</button>
            <button type="button">☆</button>
          </div>

          <p>평점 4 / 5</p>
        </div>

        <div className={styles.divider} />

        <div className={styles.photoArea}>
          <div className={styles.sectionTitle}>
            <h3>사진 첨부</h3>
            <span>2 / 5장</span>
          </div>

          <div className={styles.photoList}>
            <button type="button" className={styles.addPhotoButton}>
              <span>＋</span>
              <span>추가하기</span>
            </button>

            <ReviewPhoto />
            <ReviewPhoto />
          </div>
        </div>

        <div className={styles.tagArea}>
          <h3>어떤 매력이 있나요? (다중 선택)</h3>

          <div className={styles.tagList}>
            <ReviewTag label="#맛있어요" />
            <ReviewTag label="#친절해요" />
            <ReviewTag label="#매장이넓어요" />
            <ReviewTag label="#빵종류가다양해요" />
            <ReviewTag label="#시그니처메뉴" />
            <ReviewTag label="#포장이깔끔해요" />
          </div>
        </div>

        <div className={styles.contentArea}>
          <h3>상세한 리뷰를 남겨주세요</h3>

          <div className={styles.textareaWrapper}>
            <textarea
              placeholder="이 빵집의 특별한 점이나 추천하고 싶은 빵을 자유롭게 적어주세요."
              maxLength={1000}
            />

            <span>0 / 1000</span>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.buttonArea}>
          <button type="button" className={styles.cancelButton}>
            취소
          </button>

          <button type="button" className={styles.submitButton}>
            리뷰 등록하기
          </button>
        </div>
      </section>
    </div>
  );
}

export default ReviewCreatePage;