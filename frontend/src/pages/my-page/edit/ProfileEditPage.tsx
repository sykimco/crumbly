import BasicInfoSection from './components/BasicInfoSection'
import NotificationSection from './components/NotificationSection'
import PreferenceSection from './components/PreferenceSection'
import ProfileImagePanel from './components/ProfileImagePanel'
import styles from './ProfileEditPage.module.css'

function ProfileEditPage() {
    return(
        <div className={styles.page}>
            <div className={`${styles.content} container flex-column`}>
                <header className={styles.pageHeader}>
                    <h1>프로필 수정</h1>
                    <p>나를 더 잘 보여주는 프로필을 완성해보세요.</p>
                </header>

                <div className={styles.editLayout}>
                    <aside className={styles.sidePanel}>
                        <ProfileImagePanel/>

                    </aside>

                    <form className={styles.editForm}>
                        <BasicInfoSection/>
                        <PreferenceSection/>
                        <NotificationSection/>

                        <div className={styles.actions}>
                            <button type='button'>취소</button>
                            <button type='button'>저장하기</button>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    )
}

export default ProfileEditPage