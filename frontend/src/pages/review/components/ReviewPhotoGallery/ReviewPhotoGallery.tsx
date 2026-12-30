import styles from "./ReviewPhotoGallery.module.css";

function ReviewPhotoGallery() {
  return (
    <section className={styles.photoArea}>
      <h2>방문자 사진 모아보기</h2>

      <div className={styles.photoList}>
        <div className={styles.photoItem}>이미지</div>
        <div className={styles.photoItem}>이미지</div>
        <div className={styles.photoItem}>이미지</div>
        <div className={styles.photoItem}>이미지</div>
      </div>
    </section>
  );
}

export default ReviewPhotoGallery;