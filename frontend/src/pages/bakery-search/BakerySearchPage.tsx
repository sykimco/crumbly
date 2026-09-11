import "./BakerySearchPage.css";

function BakerySearchPage() {
  return (
    <div className="search-page">

      {/* 검색 상단 */}
      <div className="search-header">
        <h1>Explore</h1>
        <button type="button" className="close-button">
          x
        </button>
      </div>

      {/* 검색창 */}
      <div className="search-bar">
        <span>⌕</span>
        <input
          type="text"
          placeholder="빵집 이름이나 빵 이름을 검색해보세요"
        />
      </div>

      {/* 검색어 영역 */}
      <div className="search-keywords">

        {/* 최근 검색어 */}
        <section className="recent-search">
          <div className="recent-header">
            <h2>Recent Searches</h2>
            <button type="button">Clear All</button>
          </div>

          <div className="recent-list">
            <div className="recent-item">소금빵</div>
            <div className="recent-item">성심당</div>
            <div className="recent-item">유성구 베이글</div>
          </div>
        </section>

        {/* 인기 검색어 */}
        <section className="trending-search">
          <h2>Trending Now</h2>

          <div className="trending-list">
            <span className="trending-item">#튀김소보로</span>
            <span className="trending-item">#소보로</span>
            <span className="trending-item">#신상맛집</span>
            <span className="trending-item">#서구</span>
          </div>
        </section>

      </div>

      {/* 인기 빵집 */}
      <section className="popular-bakery">
        <h2>☆ Popular Bakeries</h2>

        <div className="bakery-list">

          <article className="bakery-card">
            <div className="bakery-image">
              {/* 빵집 이미지 */}
            </div>

            <div className="bakery-info">
              <h3>Maison de Pain</h3>
              <p>☆ 4.8 (120)</p>
              <span>French Pastry</span>
            </div>
          </article>

          <article className="bakery-card">
            <div className="bakery-image">
              {/* 빵집 이미지 */}
            </div>

            <div className="bakery-info">
              <h3>The Sourdough Co.</h3>
              <p>☆ 4.9 (85)</p>
              <span>Artisan Loaves</span>
            </div>
          </article>

        </div>
      </section>

    </div>
  );
}

export default BakerySearchPage;