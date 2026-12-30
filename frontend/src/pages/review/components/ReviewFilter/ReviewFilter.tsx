import styles from "./ReviewFilter.module.css";

type ReviewFilterProps = {
  label: string;
};

function ReviewFilter({ label }: ReviewFilterProps) {
  return (
    <button type="button" className={styles.filter}>
      {label}
    </button>
  );
}

export default ReviewFilter;