import styles from "./RecentSearchItem.module.css";

type RecentSearchItemProps = {
  keyword: string;
};

function RecentSearchItem({
  keyword,
}: RecentSearchItemProps) {
  return (
    <div className={styles.recentItem}>
      <span>↶</span>
      <span>{keyword}</span>
    </div>
  );
}

export default RecentSearchItem;