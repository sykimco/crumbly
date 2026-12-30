import Avatar from '../../../../shared/components/Avatar/Avatar'
import type { ProfileInput } from '../../types'
import TasteTags from '../TasteTags/TasteTags'
import styles from './ProfilePreview.module.css'

/** 프로필을 고치는 동안 다른 사람에게 보일 모습을 보여준다. */
function ProfilePreview({ profile }: { profile: ProfileInput }) {
  return (
    <div className={styles.card}>
      <Avatar bread={profile.avatar} photoUrl={profile.photoUrl} size="hero" />
      <strong className={styles.nickname}>{profile.nickname.trim() || '닉네임'}</strong>
      <p className={styles.introduction}>{profile.introduction.trim() || '소개가 아직 없어요'}</p>
      <TasteTags favoriteBreads={profile.favoriteBreads} traits={profile.traits} />
    </div>
  )
}

export default ProfilePreview
