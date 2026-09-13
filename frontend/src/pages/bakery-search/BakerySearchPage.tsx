import styles from "./BakerySearchPage.module.css";
import RecentSearchItem from "./components/RecentSearchItem/RecentSearchItem";
import SearchBakeryCard from "./components/SearchBakeryCard/SearchBakeryCard";
import TrendingTag from "./components/TrendingTag/TrendingTag";

function BakerySearchPage() {
  return (
    <div className={styles.searchPage}>
      <div className={styles.searchHeader}>
        <h1>Explore</h1>

        <button
          type="button"
          className={styles.closeButton}
        >
          x
        </button>
      </div>

      <div className={styles.searchBar}>
        <span className={styles.searchIcon}>⌕</span>

        <input
          type="text"
          placeholder="빵집 이름이나 빵 이름을 검색해보세요"
        />
      </div>

      <section className={styles.searchKeywords}>
        <div className={styles.recentSearch}>
          <div className={styles.sectionTitle}>
            <h2>Recent Searches</h2>

            <button
              type="button"
              className={styles.clearButton}
            >
              Clear All
            </button>
          </div>

          <div className={styles.recentList}>
            <RecentSearchItem keyword="소금빵" />
            <RecentSearchItem keyword="성심당" />
            <RecentSearchItem keyword="유성구 베이글" />
          </div>
        </div>

        <div className={styles.trendingSearch}>
          <h2>Trending Now</h2>

          <div className={styles.trendingList}>
            <TrendingTag keyword="튀김소보로" />
            <TrendingTag keyword="비건빵" />
            <TrendingTag keyword="신상맛집" />
            <TrendingTag keyword="대덕구" />
          </div>
        </div>
      </section>

      <section className={styles.popularBakery}>
        <h2>☆ Popular Bakeries</h2>

        <div className={styles.searchBakeryList}>
          <SearchBakeryCard
            name="Maison de Pain"
            rating="4.8"
            reviews={120}
            category="French Pastry"
          />

          <SearchBakeryCard
            name="The Sourdough Co."
            rating="4.9"
            reviews={85}
            category="Artisan Loaves"
          />
        </div>
      </section>
    </div>
  );
}

export default BakerySearchPage;