import styles from "./BakeryCard.module.css";

type BakeryCardProps = {
  name: string;
  address: string;
  imageUrl: string | null;
};

function BakeryCard({ name, address, imageUrl }: BakeryCardProps) {
  return (
    <article className={styles.bakeryCard}>
      <div
        className={styles.bakeryImage}
        style={
          imageUrl
            ? { backgroundImage: `url(${imageUrl})` }
            : undefined
        }
      ></div>

      <h3>{name}</h3>
      <p>{address}</p>
    </article>
  );
}

export default BakeryCard;