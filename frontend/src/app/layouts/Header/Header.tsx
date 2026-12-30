import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import downIcon from '../../../assets/icons/arrow-down.svg'
import Icon from '../../../shared/components/Icon/Icon'
import HeaderActions from './HeaderActions'
import MegaMenu from './MegaMenu'
import { findSection, MENUS, type MenuName } from './menus'
import styles from './Header.module.css'

type PanelName = MenuName | 'bag'

const MENU_NAMES = Object.keys(MENUS) as MenuName[]

function Header() {
  const { pathname, key } = useLocation()
  /** 연 화면(key)을 함께 기억해서, 다른 화면으로 옮기면 저절로 닫힌다. */
  const [opened, setOpened] = useState<{ panel: PanelName; key: string } | null>(null)
  const panel = opened?.key === key ? opened.panel : null
  const section = findSection(pathname)

  const close = () => setOpened(null)
  const toggle = (name: PanelName) => setOpened(panel === name ? null : { panel: name, key })

  return (
    <>
      <header className={styles.header} onKeyDown={(event) => { if (event.key === 'Escape') close() }}>
        <div className={styles.bar}>
          <Link to="/" className={styles.brand} aria-label="Crumbly 홈으로" onClick={close}>Crumbly</Link>

          <nav className={styles.navigation} aria-label="주요 메뉴">
            {MENU_NAMES.map((name) => (
              <button
                key={name}
                type="button"
                className={`${styles.menu} ${section === name ? styles.active : ''}`}
                aria-expanded={panel === name}
                onClick={() => toggle(name)}
              >
                {MENUS[name].label}
                <span className={styles.arrow}><Icon src={downIcon} /></span>
              </button>
            ))}
            <Link to="/course/my" className={`${styles.menu} ${section === 'mine' ? styles.active : ''}`} onClick={close}>
              내 코스
            </Link>
          </nav>

          <HeaderActions bagOpen={panel === 'bag'} onToggleBag={() => toggle('bag')} onCloseBag={close} />
        </div>
        {panel && panel !== 'bag' && <MegaMenu name={panel} onSelect={close} />}
      </header>
      {panel && <button type="button" className={styles.backdrop} aria-label="메뉴 닫기" onClick={close} />}
    </>
  )
}

export default Header
