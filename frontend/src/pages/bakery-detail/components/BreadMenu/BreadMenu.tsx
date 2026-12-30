import type { BreadMenuItem } from '../../../../features/bakery/types'
import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import { BREADS } from '../../../../shared/lib/bread'
import styles from './BreadMenu.module.css'

function BreadMenu({ breads }: { breads: BreadMenuItem[] }) {
  return (
    <section aria-labelledby="breads-title">
      <h2 id="breads-title" className="section-title">많이 찾는 빵</h2>
      <ul className={styles.list}>
        {breads.map(({ name, kind }) => (
          <li key={name}>
            <div className={styles.tile} style={{ backgroundColor: BREADS[kind].tile }}>
              <BreadImage bread={kind} size={104} />
            </div>
            <p className={styles.name}>{name}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default BreadMenu
