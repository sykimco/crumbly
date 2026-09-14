import { Link, useNavigate } from 'react-router'
import styles from './ProfileSummary.module.css'
import PrimaryButton from '../../../shared/components/PrimaryButton/PrimaryButton'

type ProfileSummaryProps = {
  name: string
  imageSrc?: string
}

function ProfileSummary({
  name,
  imageSrc,
}: ProfileSummaryProps) {
    const navigate = useNavigate()
    return (
        <section
        className={styles.profile}
        aria-labelledby="profile-title"
        >
        <div className={styles.imageArea}>
            {imageSrc ? (
            <img
                src={imageSrc}
                alt={`${name}님의 프로필`}
                className={styles.image}
            />
            ) : (
            <div
                className={`${styles.placeholder} flex-center`}
                aria-hidden="true"
            >
                프로필
            </div>
            )}

            <Link
            to="/mypage/edit"
            className={`${styles.editIcon} flex-center`}
            aria-label="프로필 수정"
            >
            ✎
            </Link>
        </div>

        <div className={`${styles.information} flex-column`}>
            <h1 id="profile-title">
            안녕하세요, <strong>{name}님!</strong>
            </h1>

            <p>오늘도 빵집을 향해 떠나볼까요?</p>

            <PrimaryButton onClick={ ()=> navigate('/mypage/edit')}>
                프로필 수정
            </PrimaryButton>
        </div>
        </section>
    )
}

export default ProfileSummary