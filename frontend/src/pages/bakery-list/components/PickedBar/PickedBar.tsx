import Button from '../../../../shared/components/Button/Button'
import styles from './PickedBar.module.css'

function PickedBar({ count, onCreate }: { count: number; onCreate: () => void }) {
  return (
    <div className={styles.bar} role="region" aria-label="담은 빵집">
      <strong className={styles.count}>{count}곳 담았어요</strong>
      <Button onClick={onCreate}>이 빵집들로 코스 만들기</Button>
    </div>
  )
}

export default PickedBar
