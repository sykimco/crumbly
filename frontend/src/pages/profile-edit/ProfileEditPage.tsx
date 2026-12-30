import { getMyProfile } from '../../features/user/api'
import PageStatus from '../../shared/components/PageStatus/PageStatus'
import { useAsync } from '../../shared/hooks/useAsync'
import ProfileForm from './components/ProfileForm/ProfileForm'

function ProfileEditPage() {
  const { data: profile, failed } = useAsync(getMyProfile)

  if (!profile) return <PageStatus failed={failed} failedMessage="프로필을 불러오지 못했어요." />
  return <ProfileForm initial={profile} />
}

export default ProfileEditPage
