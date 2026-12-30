import { Link } from 'react-router'
import Avatar from '../../../../shared/components/Avatar/Avatar'
import type { UserProfile } from '../../types'
import FollowButton from '../FollowButton/FollowButton'
import styles from './PersonRow.module.css'

interface PersonRowProps {
  person: UserProfile
  onFollow: (following: boolean) => void
}

/** 팔로워·팔로잉 목록의 한 사람 */
function PersonRow({ person, onFollow }: PersonRowProps) {
  return (
    <li className={styles.row}>
      <Avatar bread={person.avatar} photoUrl={person.photoUrl} />
      <div className={styles.text}>
        <Link to={`/user/${person.userId}`} className={styles.nickname}>{person.nickname}</Link>
        <p className={styles.introduction}>{person.introduction || '소개가 아직 없어요'}</p>
      </div>
      <FollowButton nickname={person.nickname} following={person.isFollowing} onChange={onFollow} />
    </li>
  )
}

export default PersonRow
