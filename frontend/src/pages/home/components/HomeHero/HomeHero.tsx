import { TRANSPORT_LABELS, TRANSPORTS } from '../../../../features/course/describe'
import type { Transport } from '../../../../features/course/types'
import { buttonClass } from '../../../../shared/components/Button/buttonClass'
import { DISTRICTS } from '../../../../shared/lib/district'
import styles from './HomeHero.module.css'

interface HomeHeroProps {
  district: string
  transport: Transport | ''
  onDistrictChange: (district: string) => void
  onTransportChange: (transport: Transport | '') => void
}

function HomeHero({ district, transport, onDistrictChange, onTransportChange }: HomeHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.text}>
        <h1 className={styles.title}>오늘은 어느<br />빵집부터 갈까?</h1>
        <p className={styles.description}>
          대전을 먼저 다녀온 사람들의 빵지순례 코스예요. 마음에 들면 그대로 가져와 내 코스로 바꾸세요.
        </p>
      </div>

      <div className={styles.search}>
        <label className={styles.field}>
          동네
          <select value={district} onChange={(event) => onDistrictChange(event.target.value)}>
            <option value="">대전 전체</option>
            {DISTRICTS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className={styles.field}>
          이동수단
          <select value={transport} onChange={(event) => onTransportChange(event.target.value as Transport | '')}>
            <option value="">상관없음</option>
            {TRANSPORTS.map((value) => <option key={value} value={value}>{TRANSPORT_LABELS[value]}</option>)}
          </select>
        </label>
        <a className={buttonClass({ className: styles.submit })} href="#courses">코스 찾기</a>
      </div>
    </section>
  )
}

export default HomeHero
