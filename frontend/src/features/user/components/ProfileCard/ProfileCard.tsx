import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import Tag from '../../../../shared/components/Tag/Tag'
import { BREADS } from '../../../../shared/lib/bread'
import type { ProfileInput } from '../../types'
import styles from './ProfileCard.module.css'

/** 다른 사람에게 보이는 내 프로필. 마이페이지와 프로필 수정의 미리보기에서 함께 쓴다. */
function ProfileCard({ profile }: { profile: ProfileInput }) {
  return (
    <div className={styles.card} style={{ backgroundColor: BREADS[profile.avatar].tile }}>
      <span className={styles.avatar}><BreadImage bread={profile.avatar} size={91} /></span>
      <p className={styles.nickname}>{profile.nickname || '닉네임'}</p>
      {profile.introduction && <p className={styles.introduction}>{profile.introduction}</p>}
      <div className={styles.breads}>
        {profile.favoriteBreads.map((bread) => <Tag key={bread} tone="white">{BREADS[bread].label}</Tag>)}
      </div>
    </div>
  )
}

export default ProfileCard
