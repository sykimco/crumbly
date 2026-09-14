import styles from "./ExploreBakeryCard.module.css";

interface ExploreBakeryCardProps {
  name: string;
  description: string;
  distance: string;
  rating: string;
}

function ExploreBakeryCard({
  name,
  description,
  distance,
  rating,
}: ExploreBakeryCardProps) {
  return (
    <div className={styles.bakeryCard}>
      <div className={styles.bakeryImage}>이미지</div>

      <div className={styles.bakeryInfo}>
        <h3>{name}</h3>
        <p>{description}</p>

        <div className={styles.bakeryMeta}>
          <span>{distance}</span>
          <span>★ {rating}</span>
        </div>
      </div>
    </div>
  );
}

export default ExploreBakeryCard;