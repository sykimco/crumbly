import styles from'./ProfileImagePanel.module.css'
function ProfileImagePanel() {
    return(
        <aside className={styles.panel}>
            <section className={styles.imageSection}>
                <h2>프로필 사진</h2>
                <div className={styles.imageWrapper}>
                    <div className={`${styles.imagePlaceholder} flex-center`}>
                        프로필 이미지
                    </div>
                    <button 
                        type="button"
                        className={styles.cameraButton}
                        aria-label="프로필 사진 선택">
                            카메라
                        </button>
                </div>

                <button
                    type="button"
                    className={styles.changeButton}>
                        사진 변경
                    </button>

                <p className={styles.fileGuide}>
                    JPG, PNG 파일 (최대5MB)
                </p>

                <p className={styles.imageGuide}>
                    좋은 사진은 다른 빵덕들과의 소통을 더즐겁게 해요!
                </p>
            </section>

            <section className={styles.previewSection}>
                <h2>프로필 미리보기</h2>

                <div className={styles.previewCard}>
                    <div className={`${styles.previewImage} flex-center`}
                        aria-hidden='true'
                    >
                        이미지
                    </div>

                    <div>
                        <strong>수연님</strong>
                        <p>오늘도 빵집을 향해 떠나볼까요?
                        <br/>
                        좋은빵, 좋은하루!
                        </p>
                    </div>
                </div>
            </section>

            <div className={styles.tip}>
                <h2>작은팁!</h2>
                <p>프로필을 자세히 설정할수록 나에게 딱 맞는 빵집 코스를 추천 받을 수 있어요!</p>
            </div>
        </aside>
    )
}

export default ProfileImagePanel