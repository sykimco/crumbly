import SecondaryButton from '../../../../../shared/components/SecondaryButton/SecondaryButton'
import { categories, regions } from '../../mockData'
import type {
  CourseFilter,
  SortOption,
} from '../../types'
import styles from './CourseFilterPanel.module.css'

type CourseFilterPanelProps = {
  filter: CourseFilter
  onFilterChange: (filter: CourseFilter) => void
}


function CourseFilterPanel({
    filter,
    onFilterChange,
}:CourseFilterPanelProps) {
    function updateFilter<Key extends keyof CourseFilter>(
        key:Key,
        value: CourseFilter[Key]
    ) {
        onFilterChange({
            ...filter,
            [key]: value,
        })
    }
        return (
            <section
            className={styles.filterPanel}
            aria-label="공유 코스 필터"
            >
            <div className={styles.categoryList}>
                {categories.map((category) => (
                <SecondaryButton
                    key={category.id}
                    type="button"
                    className={`${styles.categoryButton} ${
                    filter.category === category.id
                        ? styles.active
                        : ''
                    }`}
                    aria-pressed={filter.category === category.id}
                    onClick={() => {
                    updateFilter('category', category.id)
                    }}
                >
                    {category.label}
                </SecondaryButton>
                ))}
            </div>

            <div className={styles.detailFilters}>
                <div className={styles.regionFilter}>
                <strong className={styles.filterLabel}>
                    지역별 보기
                </strong>

                <div className={styles.regionList}>
                    {regions.map((region) => (
                    <SecondaryButton
                        key={region.id}
                        type="button"
                        className={`${styles.regionButton} ${
                        filter.region === region.id
                            ? styles.active
                            : ''
                        }`}
                        aria-pressed={filter.region === region.id}
                        onClick={() => {
                        updateFilter('region', region.id)
                        }}
                    >
                        {region.label}
                    </SecondaryButton>
                    ))}
                </div>
                </div>

                <div className={styles.searchArea}>
                <label
                    htmlFor="course-search"
                    className="sr-only"
                >
                    공유 코스 검색
                </label>

                <input
                    id="course-search"
                    type="search"
                    value={filter.keyword}
                    className={styles.searchInput}
                    placeholder="코스명, 빵집명, 태그로 검색하세요"
                    onChange={(event) => {
                    updateFilter('keyword', event.target.value)
                    }}
                />

                <label
                    htmlFor="course-sort"
                    className="sr-only"
                >
                    코스 정렬
                </label>

                <select
                    id="course-sort"
                    value={filter.sort}
                    className={styles.sortSelect}
                    onChange={(event) => {
                    updateFilter(
                        'sort',
                        event.target.value as SortOption,
                    )
                    }}
                >
                    <option value="popular">인기순</option>
                    <option value="latest">최신순</option>
                </select>
                </div>
            </div>
            </section>
  )
}

export default CourseFilterPanel