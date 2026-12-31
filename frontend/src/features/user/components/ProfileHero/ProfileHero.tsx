import type { ReactNode } from 'react'
import Avatar from '../../../../shared/components/Avatar/Avatar'
import type { Profile } from '../../types'
import TasteTags from '../TasteTags/TasteTags'
import styles from './ProfileHero.module.css'

interface ProfileHeroProps {
  profile: Profile
  /** 닉네임 아래에 적는 숫자 */
  stats: ReactNode
  /** 오른쪽에 놓는 버튼 */
  children: ReactNode
}

/** 마이페이지와 다른 사람 페이지의 맨 위 */
function ProfileHero({ profile, stats, children }: ProfileHeroProps) {
  const { nickname, avatar, photoUrl, introduction, favoriteBreads, traits } = profile
  return (
    <section className={styles.band} aria-label="프로필">
      <div className={`container-inline ${styles.inner}`}>
        <Avatar bread={avatar} photoUrl={photoUrl} size="hero" />
        <div className={styles.text}>
          <h1 className={styles.nickname}>{nickname}</h1>
          <p className={styles.introduction}>{introduction || '소개가 아직 없어요'}</p>
          {stats}
          <TasteTags favoriteBreads={favoriteBreads} traits={traits} />
        </div>
        <div className={styles.actions}>{children}</div>
      </div>
    </section>
  )
}

export default ProfileHero
