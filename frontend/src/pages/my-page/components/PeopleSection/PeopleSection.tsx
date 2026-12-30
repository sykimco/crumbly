import { useState } from 'react'
import FollowButton from '../../../../features/user/components/FollowButton/FollowButton'
import type { UserProfile } from '../../../../features/user/types'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import styles from './PeopleSection.module.css'

interface PeopleSectionProps {
  followers: UserProfile[]
  followings: UserProfile[]
  followerCount: number
  followingCount: number
  onFollow: (person: UserProfile, following: boolean) => void
  onSelect: (userId: number) => void
}

function PeopleSection({
  followers, followings, followerCount, followingCount, onFollow, onSelect,
}: PeopleSectionProps) {
  const [showing, setShowing] = useState<'followers' | 'followings'>('followers')
  const showingFollowers = showing === 'followers'
  const people = showingFollowers ? followers : followings
  const tabClass = (active: boolean) => `${styles.tab} ${active ? styles.active : ''}`

  return (
    <section aria-label="팔로워와 팔로잉">
      <div className={styles.tabs} role="group" aria-label="목록 고르기">
        <button
          type="button"
          className={tabClass(showingFollowers)}
          aria-pressed={showingFollowers}
          onClick={() => setShowing('followers')}
        >
          팔로워 {followerCount}
        </button>
        <button
          type="button"
          className={tabClass(!showingFollowers)}
          aria-pressed={!showingFollowers}
          onClick={() => setShowing('followings')}
        >
          팔로잉 {followingCount}
        </button>
      </div>

      {people.length === 0 && (
        <p className={styles.empty}>
          {showingFollowers
            ? '아직 팔로워가 없어요. 다녀온 코스를 공개해보세요.'
            : '아직 팔로우한 사람이 없어요. 마음에 드는 코스의 글쓴이를 눌러보세요.'}
        </p>
      )}

      <ul>
        {people.map((person) => (
          <li key={person.userId} className={styles.person}>
            <button
              type="button"
              className={styles.profile}
              aria-label={`${person.nickname} 님 정보 보기`}
              onClick={() => onSelect(person.userId)}
            >
              <BreadTile bread={person.avatar} size={60} breadSize={39} shape="circle" />
              <span className={styles.text}>
                <strong className={styles.nickname}>{person.nickname}</strong>
                <span className={styles.introduction}>{person.introduction || '소개가 아직 없어요'}</span>
              </span>
            </button>
            <FollowButton
              className={styles.follow}
              nickname={person.nickname}
              following={person.isFollowing}
              onChange={(following) => onFollow(person, following)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default PeopleSection
