import type { ReactNode } from 'react'
import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import Modal from '../../../../shared/components/Modal/Modal'
import PageStatus from '../../../../shared/components/PageStatus/PageStatus'
import Tag from '../../../../shared/components/Tag/Tag'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { BREADS } from '../../../../shared/lib/bread'
import { getUser, setFollowing } from '../../api'
import FollowButton from '../FollowButton/FollowButton'
import styles from './UserProfileModal.module.css'

interface UserProfileModalProps {
  userId: number
  onClose: () => void
  /** 팔로우하기 직전에 부른다. false를 돌려주면 팔로우하지 않는다. */
  beforeFollow?: () => boolean
  onFollowChange?: () => void
  /** 이 사람이 공개한 코스. 코스 데이터는 화면이 넣어 준다. */
  children?: ReactNode
}

function UserProfileModal({ userId, onClose, beforeFollow, onFollowChange, children }: UserProfileModalProps) {
  const { data: user, failed, setData } = useAsync(() => getUser(userId), String(userId))

  async function handleFollow(following: boolean) {
    if (beforeFollow && !beforeFollow()) return
    setData(await setFollowing(userId, following))
    onFollowChange?.()
  }

  return (
    <Modal label={user ? `${user.nickname} 님 정보` : '사용자 정보'} onClose={onClose}>
      {!user ? (
        <PageStatus failed={failed} failedMessage="사용자 정보를 불러오지 못했어요." />
      ) : (
        <>
          <div className={styles.cover} style={{ backgroundColor: BREADS[user.avatar].tile }} />
          <div className={styles.body}>
            <span className={styles.avatar}>
              <BreadTile bread={user.avatar} size={104} breadSize={78} shape="circle" />
            </span>
            <h2 className={styles.nickname}>{user.nickname}</h2>
            {user.introduction && <p>{user.introduction}</p>}
            <div className={styles.breads}>
              {user.favoriteBreads.map((bread) => <Tag key={bread}>{BREADS[bread].label}</Tag>)}
            </div>
            <dl className={styles.counts}>
              <div><dt>팔로워</dt><dd>{user.followerCount}</dd></div>
              <div><dt>팔로잉</dt><dd>{user.followingCount}</dd></div>
            </dl>
            {user.isMe
              ? <ButtonLink to="/mypage" variant="secondary" className={styles.action}>마이페이지</ButtonLink>
              : (
                <FollowButton
                  className={styles.action}
                  nickname={user.nickname}
                  following={user.isFollowing}
                  onChange={handleFollow}
                />
              )}
            {children}
          </div>
        </>
      )}
    </Modal>
  )
}

export default UserProfileModal
