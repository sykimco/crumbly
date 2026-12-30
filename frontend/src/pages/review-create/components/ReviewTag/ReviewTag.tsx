import styles from "./ReviewTag.module.css";

type ReviewTagProps = {
  label: string;
};

function ReviewTag({ label }: ReviewTagProps) {
  return (
    <button type="button" className={styles.tag}>
      {label}
    </button>
  );
}

export default ReviewTag;