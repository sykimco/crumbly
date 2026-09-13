import styles from "./TrendingTag.module.css";

type TrendingTagProps = {
  keyword: string;
};

function TrendingTag({
  keyword,
}: TrendingTagProps) {
  return (
    <button
      type="button"
      className={styles.trendingTag}
    >
      #{keyword}
    </button>
  );
}

export default TrendingTag;