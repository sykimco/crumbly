import styles from "./SearchBakeryCard.module.css";

type SearchBakeryCardProps = {
  name: string;
  rating: string;
  reviews: number;
  category: string;
};

function SearchBakeryCard({
  name,
  rating,
  reviews,
  category,
}: SearchBakeryCardProps) {
  return (
    <article className={styles.searchBakeryCard}>
      <div className={styles.searchBakeryImage}>
        이미지
      </div>

      <div className={styles.searchBakeryInfo}>
        <h3>{name}</h3>
        <p>☆ {rating} ({reviews})</p>
        <span>{category}</span>
      </div>
    </article>
  );
}

export default SearchBakeryCard;