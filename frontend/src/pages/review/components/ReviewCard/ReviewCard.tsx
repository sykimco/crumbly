import styles from "./ReviewCard.module.css";

type ReviewCardProps = {
  profile: string;
  name: string;
  date: string;
  rating: string;
  content: string;
  hasImage?: boolean;
};

function ReviewCard({
  profile,
  name,
  date,
  rating,
  content,
  hasImage = false,
}: ReviewCardProps) {
  return (
    <div className={styles.reviewCard}>
      <div className={styles.reviewTop}>
        <div className={styles.userInfo}>
          <div className={styles.profile}>{profile}</div>

          <div>
            <strong>{name}</strong>
            <p>{date}</p>
          </div>
        </div>

        <span className={styles.rating}>{rating}</span>
      </div>

      <p className={styles.reviewText}>{content}</p>

      {hasImage && <div className={styles.reviewImage}>이미지</div>}
    </div>
  );
}

export default ReviewCard;