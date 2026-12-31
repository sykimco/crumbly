import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './FloatingAction.module.css'

interface FloatingActionProps {
  /** true면 넓은 화면에서도 원래 자리가 지나간 뒤 오른쪽 아래로 따라온다. */
  followScroll?: boolean
  /** 버튼이나 버튼 모양 링크 하나 */
  children: ReactNode
}

/** 새로 만드는 버튼의 자리. 좁은 화면에서는 늘 엄지가 닿는 오른쪽 아래에 둔다. */
function FloatingAction({ followScroll = false, children }: FloatingActionProps) {
  const place = useRef<HTMLDivElement>(null)
  const [passed, setPassed] = useState(false)

  useEffect(() => {
    if (!followScroll || !place.current) return
    const observer = new IntersectionObserver(([entry]) => {
      setPassed(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(place.current)
    return () => observer.disconnect()
  }, [followScroll])

  return (
    <div ref={place} className={styles.place}>
      <div className={`${styles.action} ${passed ? styles.floating : ''}`}>{children}</div>
    </div>
  )
}

export default FloatingAction
