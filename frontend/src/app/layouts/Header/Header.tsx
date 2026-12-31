import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import HeaderActions, { type ActionPanel } from './HeaderActions'
import HeaderSearch from './HeaderSearch'
import { MENUS } from './menus'
import styles from './Header.module.css'

function Header() {
  const { pathname, key } = useLocation()
  /** 연 화면(key)을 함께 기억해서, 다른 화면으로 옮기면 저절로 닫힌다. */
  const [opened, setOpened] = useState<{ panel: ActionPanel; key: string } | null>(null)
  const panel = opened?.key === key ? opened.panel : null
  const current = MENUS.find((menu) => menu.pattern.test(pathname))

  const close = () => setOpened(null)
  const toggle = (name: ActionPanel) => setOpened(panel === name ? null : { panel: name, key })

  return (
    <>
      <header className={styles.header} onKeyDown={(event) => { if (event.key === 'Escape') close() }}>
        <div className={styles.bar}>
          <Link to="/" className={styles.brand} aria-label="Crumbly 홈으로">Crumbly</Link>

          <nav className={styles.navigation} aria-label="주요 메뉴">
            {MENUS.map((menu) => (
              <Link key={menu.label} to={menu.to} className={`${styles.menu} ${menu === current ? styles.active : ''}`}>
                {menu.label}
              </Link>
            ))}
          </nav>

          <HeaderSearch key={key} />
          <HeaderActions opened={panel} onToggle={toggle} onClose={close} />
        </div>
      </header>
      {panel && <button type="button" className={styles.backdrop} aria-label="닫기" onClick={close} />}
    </>
  )
}

export default Header
