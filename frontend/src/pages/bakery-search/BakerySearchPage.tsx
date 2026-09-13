import styles from "./BakerySearchPage.module.css";
import SearchBakeryCard from "./components/SearchBakeryCard/SearchBakeryCard";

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
            <div className={styles.recentItem}>
              <span>↶</span>
              <span>소금빵</span>
            </div>

            <div className={styles.recentItem}>
              <span>↶</span>
              <span>성심당</span>
            </div>

            <div className={styles.recentItem}>
              <span>↶</span>
              <span>유성구 베이글</span>
            </div>
          </div>
        </div>

        <div className={styles.trendingSearch}>
          <h2>Trending Now</h2>

          <div className={styles.trendingList}>
            <button type="button">#튀김소보로</button>
            <button type="button">#비건빵</button>
            <button type="button">#신상맛집</button>
            <button type="button">#대덕구</button>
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