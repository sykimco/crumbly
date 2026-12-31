import { useBag } from '../../../../features/bakery/bag'
import ButtonLink from '../../../../shared/components/Button/ButtonLink'
import styles from './BagTray.module.css'

/** 담은 빵집이 있으면 목록 아래에 붙어서 코스 만들기로 이어 준다. */
function BagTray() {
  const { bakeries } = useBag()
  if (bakeries.length === 0) return null
  return (
    <div className={styles.tray}>
      <p className={styles.text}>
        <strong className={styles.title}>담은 빵집 {bakeries.length}곳</strong>
        <span className={styles.names}>{bakeries.map((bakery) => bakery.name).join(' → ')}</span>
      </p>
      <ButtonLink to={`/course/create?bakeries=${bakeries.map((bakery) => bakery.bakeryId).join(',')}`}>코스 만들기</ButtonLink>
    </div>
  )
}

export default BagTray
