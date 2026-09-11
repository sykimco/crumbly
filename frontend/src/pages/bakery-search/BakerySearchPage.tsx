import "./BakerySearchPage.css";

function BakerySearchPage() {
    return (
        <div className="search-page">

            {/* 검색 상단 */}
            <div className="search-header">
                <h1>Explore</h1>

                <button
                    type="button"
                    className="close-button"
                >
                    x
                </button>
            </div>

            {/* 검색창 */}
            <div className="search-bar">
                <span className="search-icon">⌕</span>

                <input
                    type="text"
                    placeholder="빵집 이름이나 빵 이름을 검색해보세요"
                />
            </div>

            {/* 검색어 영역 */}
            <section className="search-keywords">

                {/* 최근 검색어 */}
                <div className="recent-search">
                    <div className="section-title">
                        <h2>Recent Searches</h2>

                        <button
                            type="button"
                            className="clear-button"
                        >
                            Clear All
                        </button>
                    </div>

                    <div className="recent-list">
                        <div className="recent-item">
                            <span>↶</span>
                            <span>소금빵</span>
                        </div>

                        <div className="recent-item">
                            <span>↶</span>
                            <span>성심당</span>
                        </div>

                        <div className="recent-item">
                            <span>↶</span>
                            <span>유성구 베이글</span>
                        </div>
                    </div>
                </div>

                {/* 인기 검색어 */}
                <div className="trending-search">
                    <h2>Trending Now</h2>

                    <div className="trending-list">
                        <button type="button">#튀김소보로</button>
                        <button type="button">#비건빵</button>
                        <button type="button">#신상맛집</button>
                        <button type="button">#대덕구</button>
                    </div>
                </div>

            </section>

            {/* 인기 빵집 */}
            <section className="popular-bakery">
                <h2>☆ Popular Bakeries</h2>

                <div className="search-bakery-list">

                    {/* 빵집 카드 */}
                    <article className="search-bakery-card">
                        <div className="search-bakery-image">
                            이미지
                        </div>

                        <div className="search-bakery-info">
                            <h3>Maison de Pain</h3>
                            <p>☆ 4.8 (120)</p>
                            <span>French Pastry</span>
                        </div>
                    </article>

                    {/* 빵집 카드 */}
                    <article className="search-bakery-card">
                        <div className="search-bakery-image">
                            이미지
                        </div>

                        <div className="search-bakery-info">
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