import { useState } from 'react'
import linkIcon from '../../../assets/icons/link.svg'
import Icon from '../Icon/Icon'
import styles from './CopyLinkButton.module.css'

const LABELS = {
  ready: '',
  copied: '복사했어요',
  failed: '주소창에서 복사해 주세요',
}

/** 지금 보는 화면의 주소를 복사한다. 결과는 버튼 위에 잠시 알려준다. */
function CopyLinkButton() {
  const [status, setStatus] = useState<keyof typeof LABELS>('ready')

  async function handleCopy() {
    try {
      // https나 localhost가 아니면 브라우저가 클립보드를 막는다.
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
    setTimeout(() => setStatus('ready'), 2500)
  }

  return (
    <span className={styles.root}>
      <button type="button" className={styles.button} aria-label="링크 복사" title="링크 복사" onClick={handleCopy}>
        <Icon src={linkIcon} size={22} />
      </button>
      <span className={styles.result} role="status">{LABELS[status]}</span>
    </span>
  )
}

export default CopyLinkButton
