import { getMyProfile } from '../../features/user/api'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import ProfileForm from './components/ProfileForm/ProfileForm'
import WithdrawButton from './components/WithdrawButton/WithdrawButton'
import styles from './ProfileEditPage.module.css'

function ProfileEditPage() {
  const { data: profile, failed } = useAsync(getMyProfile)
  if (!profile) return <PageStatus failed={failed} failedMessage="프로필을 불러오지 못했어요." />
  return (
    <>
      <ProfileForm initial={profile} />
      <div className={`container-inline ${styles.withdraw}`}><WithdrawButton /></div>
    </>
  )
}

export default ProfileEditPage
