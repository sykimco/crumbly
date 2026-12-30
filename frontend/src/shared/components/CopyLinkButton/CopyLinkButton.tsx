import { useState } from 'react'
import linkIcon from '../../../assets/icons/link.svg'
import Button from '../Button/Button'
import Icon from '../Icon/Icon'

const LABELS = {
  ready: '링크 복사',
  copied: '복사했어요',
  failed: '주소창에서 복사해 주세요',
}

/** 지금 보는 화면의 주소를 복사한다. 결과는 버튼 글자로 잠시 알려준다. */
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
    <Button variant="secondary" onClick={handleCopy}>
      <Icon src={linkIcon} /><span aria-live="polite">{LABELS[status]}</span>
    </Button>
  )
}

export default CopyLinkButton
