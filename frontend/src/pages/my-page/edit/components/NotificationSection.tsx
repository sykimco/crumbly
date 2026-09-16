import styles from './NotificationSection.module.css'

function NotificationSection() {
        return (
            <section className={styles.section}>
            <header className={`${styles.header} flex-between`}>
                <h2>알림 설정</h2>

                <p>새로운 소식을 가장 먼저 받아보세요.</p>
            </header>

            <div className={`${styles.notificationList} flex-column`}>
                <div className={`${styles.notificationItem} flex-between`}>
                <div className={styles.information}>
                    <span className={styles.icon} aria-hidden="true">
                    알림
                    </span>

                    <div>
                    <h3>새 코스 추천 받기</h3>
                    <p>내 취향에 맞는 새로운 빵집 코스를 추천받아요.</p>
                    </div>
                </div>

                <label className={styles.switch}>
                    <input
                    type="checkbox"
                    name="courseRecommendationNotification"
                    defaultChecked
                    />

                    <span aria-hidden="true" />
                    <span className="sr-only">
                    새 코스 추천 알림 설정
                    </span>
                </label>
                </div>

                <div className={`${styles.notificationItem} flex-between`}>
                <div className={styles.information}>
                    <span className={styles.icon} aria-hidden="true">
                    소식
                    </span>

                    <div>
                    <h3>찜한 빵집 소식 받기</h3>
                    <p>찜한 빵집의 새로운 소식과 이벤트를 받아봐요.</p>
                    </div>
                </div>

                <label className={styles.switch}>
                    <input
                    type="checkbox"
                    name="favoriteBakeryNotification"
                    defaultChecked
                    />

                    <span aria-hidden="true" />
                    <span className="sr-only">
                    찜한 빵집 소식 알림 설정
                    </span>
                </label>
                </div>
            </div>
            </section>
  )
}

export default NotificationSection