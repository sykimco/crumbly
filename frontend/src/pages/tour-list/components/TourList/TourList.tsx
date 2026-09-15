import styles from './TourList.module.css'
import ImageCard from '../../../../shared/components/ImageCard/ImageCard'
import Badge from '../../../../shared/components/Badge/Badge'
import ContentSection from '../../../../shared/components/ContentSection/ContentSection'

const tourList = [
    {
        id:1,
        name: '대전 소금빵 투어',
        image: '',
        description: '소금빵 맛집만!',
        count: "4",
        hour: "4",
        transport: '대중교통'
    },
    {
        id:2,
        name: '대전 소금빵 투어',
        image: '',
        description: '소금빵 맛집만!',
        count: "4",
        hour: "4",
        transport: '대중교통'
    },
    {
        id:3,
        name: '대전 소금빵 투어',
        image: '',
        description: '소금빵 맛집만!',
        count: "4",
        hour: "4",
        transport: '대중교통'
    }
]



function TourList() {
        return (
            <ContentSection
            title="내 코스 목록"
            className={styles.section}
            >
            <ul className={styles.grid}>
                {tourList.map((tour) => (
                <li key={tour.id} className={styles.item}>
                    <ImageCard
                    imageSrc={tour.image}
                    imageAlt={tour.name}
                    className={styles.card}
                    imageClassName={styles.imageArea}
                    >
                    <div className={styles.cardHeader}>
                        <Badge
                        content="공개"
                        variant="success"
                        />

                        <button
                        type="button"
                        className={styles.menuButton}
                        aria-label={`${tour.name} 메뉴`}
                        >
                        ⋮
                        </button>
                    </div>

                    <h3 className={styles.title}>
                        {tour.name}
                    </h3>

                    <p className={styles.description}>
                        {tour.description}
                    </p>

                    <div className={styles.information}>
                        <Badge content={`${tour.count}곳`}/>
                        <Badge content={`예상 ${tour.hour}시간`}/>
                        <Badge content={`${tour.transport}`}/>
                    </div>

                    <div className={styles.actions}>
                        <button type="button">코스 보기 →</button>
                        <button type="button">수정</button>
                        <button type="button" aria-label="더보기">
                        ···
                        </button>
                    </div>
                    </ImageCard>
                </li>
                ))}
            </ul>
            </ContentSection>
        )
    }
export default TourList