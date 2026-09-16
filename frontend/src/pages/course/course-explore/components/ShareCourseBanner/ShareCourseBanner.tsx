import { useNavigate } from "react-router"
import styles from './ShareCourseBanner.module.css'
import PrimaryButton from "../../../../../shared/components/PrimaryButton/PrimaryButton"

function ShareCourseBanner(){
    const navigate = useNavigate()

    function handleShareCourse() {
        navigate('/course/create')
    }

    return(
        <section className={styles.banner}>
        <div className={styles.content}>
            <span className={styles.eyebrow}>
            GOOD BREAD, BETTER DAYS
            </span>

            <h2>
            나만 알기 아까운
            <br />
            비밀 빵집 코스가 있나요?
            </h2>

            <p>
            내가 발견한 빵집과 코스를 다른 사람들과 공유해보세요.
            <br />
            특별한 대전의 맛을 함께 알릴 수 있어요.
            </p>

            <PrimaryButton onClick={handleShareCourse}>
            지금 코스 공유하기 →
            </PrimaryButton>
        </div>

        </section>
    )
}

export default ShareCourseBanner