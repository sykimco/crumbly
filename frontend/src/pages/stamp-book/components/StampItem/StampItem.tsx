import styles from "./StampItem.module.css";

type StampItemProps = {
  collected: boolean;
};

function StampItem({ collected }: StampItemProps) {
  return (
    <button type="button" className={styles.stampItem}>
      {collected ? "PNG" : "?"}
    </button>
  );
}

export default StampItem;