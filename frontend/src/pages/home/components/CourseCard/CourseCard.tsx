import styles from "./CourseCard.module.css";

function CourseCard() {
  return (
    <article className={styles.courseCard}>
      <div className={styles.courseImage}></div>

      <div className={styles.courseInfo}>
        <h3>코스 이름</h3>
        <p>대전의 인기 빵집을 둘러보는 추천 코스입니다.</p>
      </div>
    </article>
  );
}

export default CourseCard;