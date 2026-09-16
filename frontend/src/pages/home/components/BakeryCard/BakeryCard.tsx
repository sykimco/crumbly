import styles from "./BakeryCard.module.css";

function BakeryCard() {
  return (
    <article className={styles.bakeryCard}>
      <div className={styles.bakeryImage}></div>

      <h3>빵집 이름</h3>
      <p>빵집 위치</p>
    </article>
  );
}

export default BakeryCard;