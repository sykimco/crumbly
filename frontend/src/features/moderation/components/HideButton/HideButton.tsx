import { useState } from 'react'
import Button from '../../../../shared/components/Button/Button'
import { restoreContent } from '../../adminApi'
import type { Content } from '../../types'
import HideDialog from '../HideDialog/HideDialog'
import styles from './HideButton.module.css'

interface HideButtonProps {
  content: Content
  /** 눈에 띄어야 하는 자리에서는 primary를 쓴다. */
  variant?: 'primary' | 'secondary'
  onChanged: () => void
}

/** 보이는 글이면 이유를 물어 숨기고, 숨긴 글이면 바로 되돌린다. */
function HideButton({ content, variant = 'secondary', onChanged }: HideButtonProps) {
  const [asking, setAsking] = useState(false)
  const [working, setWorking] = useState(false)
  const [failed, setFailed] = useState(false)

  async function handleRestore() {
    setWorking(true)
    setFailed(false)
    try {
      await restoreContent(content)
      onChanged()
    } catch {
      setFailed(true)
    } finally {
      setWorking(false)
    }
  }

  return (
    <>
      <Button
        variant={variant}
        className={styles.button}
        disabled={working}
        onClick={content.hidden ? handleRestore : () => setAsking(true)}
      >
        {content.hidden ? '복구' : '숨기기'}
      </Button>
      {failed && <span className="error-text" role="alert">다시 눌러주세요.</span>}
      {asking && (
        <HideDialog
          target={content}
          onHidden={() => { setAsking(false); onChanged() }}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}

export default HideButton
