import Button from '../../../../shared/components/Button/Button'

interface FollowButtonProps {
  nickname: string
  following: boolean
  onChange: (following: boolean) => void
  className?: string
}

function FollowButton({ nickname, following, onChange, className }: FollowButtonProps) {
  return (
    <Button
      variant={following ? 'secondary' : 'primary'}
      className={className}
      aria-label={following ? `${nickname} 님 팔로우 취소` : `${nickname} 님 팔로우`}
      onClick={() => onChange(!following)}
    >
      {following ? '팔로잉' : '팔로우'}
    </Button>
  )
}

export default FollowButton
