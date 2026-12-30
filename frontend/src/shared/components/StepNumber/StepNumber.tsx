import styles from './StepNumber.module.css'

/** 방문 순서. 지도 핀의 번호와 같은 모양이다. */
function StepNumber({ value }: { value: number }) {
  return <span className={styles.number}>{value}</span>
}

export default StepNumber
