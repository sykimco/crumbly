import { useState } from 'react'
import Button from '../../../../shared/components/Button/Button'
import styles from './FollowButton.module.css'

interface FollowButtonProps {
  nickname: string
  following: boolean
  onChange: (following: boolean) => Promise<void>
}

function FollowButton({ nickname, following, onChange }: FollowButtonProps) {
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleClick() {
    setSaving(true)
    setFailed(false)
    try {
      await onChange(!following)
    } catch {
      setFailed(true)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <Button
        variant={following ? 'secondary' : 'primary'}
        className={styles.button}
        aria-label={following ? `${nickname} 님 팔로우 취소` : `${nickname} 님 팔로우`}
        disabled={saving}
        onClick={handleClick}
      >
        {following ? '팔로잉' : '팔로우'}
      </Button>
      {failed && <span className="error-text" role="alert">다시 눌러주세요.</span>}
    </>
  )
}

export default FollowButton
