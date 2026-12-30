import styles from "./RegionFilter.module.css";

type RegionFilterProps = {
  name: string;
  count: number;
};

function RegionFilter({ name, count }: RegionFilterProps) {
  return (
    <button type="button" className={styles.regionFilter}>
      {name} ({count})
    </button>
  );
}

export default RegionFilter;