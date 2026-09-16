import SecondaryButton from '../../../../../shared/components/SecondaryButton/SecondaryButton'
import BakeryCourseCard from '../BakeryCourseCard/BakeryCourseCard'
import styles from './SelectedBakeryList.module.css'
import type { BakerySummary } from '../../types'
type SelectedBakeryListProps = {
  bakeries: BakerySummary[]
  travelMinutes: number[]
  onRemove: (bakeryId: number) => void
  onReset: () => void
}


function SelectedBakeryList({
    bakeries,
    travelMinutes,
    onRemove,
    onReset
}: SelectedBakeryListProps) {
    const bakeryCount = bakeries.length
    const totalMinutes = travelMinutes.reduce(
        (total, minutes) => total + minutes,
        0,
    )
    return (
        <section
        className={styles.section}
        aria-labelledby="selected-bakery-title"
        >
        <header className={styles.header}>
            <h2 id="selected-bakery-title">
            선택한 빵집 {bakeryCount}곳
            <span className={styles.totalTime}>
                · 총 예상 {totalMinutes}분
            </span>
            </h2>

            <button
            type="button"
            className={styles.resetButton}
            onClick={onReset}
            disabled={bakeryCount === 0}
            >
            초기화
            </button>
        </header>

        {bakeryCount > 0 ? (
            <ol className={styles.list}>
            {bakeries.map((bakery, index) => {
                const isLastBakery =
                index === bakeries.length - 1

                return (
                <li
                    key={bakery.id}
                    className={styles.item}
                >
                    <div className={styles.cardRow}>
                    <span
                        className={styles.order}
                        aria-label={`${index + 1}번째 장소`}
                    >
                        {index + 1}
                    </span>

                    <BakeryCourseCard bakery={bakery}>
                        <button
                        type="button"
                        className={styles.removeButton}
                        aria-label={`${bakery.name} 삭제`}
                        onClick={() => onRemove(bakery.id)}
                        >
                        ×
                        </button>
                    </BakeryCourseCard>
                    </div>

                    {!isLastBakery && (
                    <div className={styles.transport}>
                        <SecondaryButton>
                        대중교통 {travelMinutes[index] ?? 0}분
                        </SecondaryButton>
                    </div>
                    )}
                </li>
                )
            })}
            </ol>
        ) : (
            <p className={styles.emptyMessage}>
            코스에 추가한 빵집이 없습니다.
            </p>
        )}
        </section>
    )
    }

export default SelectedBakeryList