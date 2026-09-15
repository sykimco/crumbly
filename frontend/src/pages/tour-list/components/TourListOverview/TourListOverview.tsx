import styles from './TourListOverview.module.css'
type TourListOverviewProps = {
    courseCount:number
}

function TourListOverview({
    courseCount,
}: TourListOverviewProps){
    return(
        <section className={styles.overview}
        aria-labelledby="tour-list-title">
            
            <div className={styles.content}>
                <h1 
                    id="tour-list-title"
                    className={styles.title}>
                        내가 만든 코스
                    </h1>

                 <div className={styles.description}>
                <p>나만의 빵집 여행 코스를 관리해보세요.</p>
                </div>

                <div className={styles.courseCount}>
                        <span className={styles.courseCountIcon}
                        aria-hidden="true">
                        ◫
                      </span>
                    
                <span>
                    총 <strong>{courseCount}개</strong>의 코스가 있어요!
                </span>
                
            </div>
            
            </div>

        </section>
    )
    
}

export default TourListOverview