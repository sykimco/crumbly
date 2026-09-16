import ContentSection from '../../../shared/components/ContentSection/ContentSection'
import ImageCard from '../../../shared/components/ImageCard/ImageCard'
import styles from './StampPreviewSection.module.css'
import type { StampPreviewItem } from '../types'


type StampPreviewSectionProps = {
    stamps: StampPreviewItem[]
    visitedCount: number
    totalCount: number
}
function StampPreviewSection({
    stamps,
    visitedCount,
    totalCount
}: StampPreviewSectionProps) {
    return(
        <ContentSection
            title='스탬프북 미리보기'
            morePath='/stamp'
        >

        <div className={styles.progressArea}>
            <span>
                방문한 빵집 <strong>{visitedCount}곳</strong>
            </span>

            <progress
                value={visitedCount}
                max={totalCount}
                aria-label={`스탬프 ${totalCount}개 중 ${visitedCount}개 획득`}
                />

            <span>
                {visitedCount} / {totalCount}
            </span>
        </div>

        <ul className={styles.cardList}>
            {stamps.map((stamp)=>(
                <li key={stamp.id}>
                    <ImageCard
                    imageSrc={stamp.imageSrc}
                    imageAlt={stamp.bakeryName}
                    overlay={
                        <span className={styles.stampImage}>
                            {stamp.visited? 'VISITED' : 'LOCKED'}
                        </span>
                    }
                    >
                        <h3>{stamp.bakeryName}</h3>
                        <p>
                            {stamp.visited ? stamp.visitedAt : '미방문'}
                        </p>
                    </ImageCard>
                </li>
            ))}
        </ul>

        </ContentSection>
    )
}

export default StampPreviewSection