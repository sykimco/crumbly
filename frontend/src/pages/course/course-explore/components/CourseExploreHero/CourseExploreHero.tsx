import { useNavigate } from 'react-router'
import PrimaryButton from '../../../../../shared/components/PrimaryButton/PrimaryButton'
import styles from './CourseExploreHero.module.css'

function CourseExploreHero() {
    const navigate = useNavigate()

    function handleCreateCourse() {
        navigate('/course/create')
    }
        return(
            <section className={styles.hero}>
                <div className={styles.content}>

                    <h1 className={styles.title}>
                     <strong>코스 공유</strong>
                    </h1>

                    <p className={styles.description}>
                    대전의 빵순이·빵돌이들이 직접 발로 뛰어 만든
                    알짜배기 코스를 만나보세요.
                    <br />
                    나만의 루트도 자유롭게 공유할 수 있습니다.
                    </p>

                    <PrimaryButton
                    className={styles.createButton}
                    onClick={handleCreateCourse}
                    >
                    ＋ 나만의 코스 공유하기
                    </PrimaryButton>
                </div>
        </section>
        )
}

export default CourseExploreHero