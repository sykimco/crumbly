import styles from './PreferenceSection.module.css'

const regions = [
  { label: '중구', value: 'jung-gu' },
  { label: '서구', value: 'seo-gu' },
  { label: '유성구', value: 'yuseong-gu' },
  { label: '대덕구', value: 'daedeok-gu' },
  { label: '동구', value: 'dong-gu' },
]

const breadStyles = [
  { label: '크루아상', value: 'croissant' },
  { label: '식빵', value: 'white-bread' },
  { label: '케이크', value: 'cake' },
  { label: '소금빵', value: 'salt-bread' },
  { label: '디저트', value: 'dessert' },
]

function PreferenceSection() {
        return (
            <section className={styles.section}>
            <header className={`${styles.header} flex-between`}>
                <h2>취향 설정</h2>
                <p>내 취향에 맞는 빵집과 코스를 추천해드려요.</p>
            </header>

            <div className={`${styles.preferenceGroups} flex-column`}>
                <fieldset className={styles.preferenceGroup}>
                <legend className="sr-only">관심 지역</legend>

                <div className={styles.preferenceRow}>
                    <span className={styles.groupTitle}>
                    관심 지역
                    </span>

                    <div className={styles.options}>
                    {regions.map((region) => (
                        <label
                        key={region.value}
                        className={styles.option}
                        >
                        <input
                            type="checkbox"
                            name="preferredRegions"
                            value={region.value}
                            defaultChecked={
                            region.value === 'jung-gu' ||
                            region.value === 'yuseong-gu'
                            }
                        />

                        <span>{region.label}</span>
                        </label>
                    ))}
                    </div>
                </div>
                </fieldset>

                <fieldset className={styles.preferenceGroup}>
                <legend className="sr-only">선호 빵 스타일</legend>

                <div className={styles.preferenceRow}>
                    <span className={styles.groupTitle}>
                    선호 빵 스타일
                    </span>

                    <div className={styles.options}>
                    {breadStyles.map((breadStyle) => (
                        <label
                        key={breadStyle.value}
                        className={styles.option}
                        >
                        <input
                            type="checkbox"
                            name="preferredBreadStyles"
                            value={breadStyle.value}
                            defaultChecked={
                            breadStyle.value === 'croissant' ||
                            breadStyle.value === 'cake' ||
                            breadStyle.value === 'salt-bread'
                            }
                        />

                        <span>{breadStyle.label}</span>
                        </label>
                    ))}
                    </div>
                </div>
                </fieldset>
            </div>
            </section>
        )
}

export default PreferenceSection