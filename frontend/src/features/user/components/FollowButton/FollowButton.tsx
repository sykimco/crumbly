import Button from '../../../../shared/components/Button/Button'
import styles from './FollowButton.module.css'

interface FollowButtonProps {
  nickname: string
  following: boolean
  onChange: (following: boolean) => void
}

function FollowButton({ nickname, following, onChange }: FollowButtonProps) {
  return (
    <Button
      variant={following ? 'secondary' : 'primary'}
      className={styles.button}
      aria-label={following ? `${nickname} 님 팔로우 취소` : `${nickname} 님 팔로우`}
      onClick={() => onChange(!following)}
    >
      {following ? '팔로잉' : '팔로우'}
    </Button>
  )
}

export default FollowButton
