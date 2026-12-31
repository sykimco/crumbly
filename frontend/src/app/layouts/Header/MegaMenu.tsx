import { Link } from 'react-router'
import Icon from '../../../shared/components/Icon/Icon'
import { DISTRICTS } from '../../../shared/lib/district'
import { MENUS, type MenuGroup, type MenuName } from './menus'
import styles from './MegaMenu.module.css'

interface MegaMenuProps {
  name: MenuName
  onSelect: () => void
}

/** 코스, 빵집을 누르면 아래로 펼쳐지는 넓은 메뉴 */
function MegaMenu({ name, onSelect }: MegaMenuProps) {
  return (
    <div className={styles.panel}>
      <div className={`${styles.inner} ${name === 'course' ? styles.courseInner : ''}`}>
        {MENUS[name].groups.map((group) => <LinkGroup key={group.title} group={group} onSelect={onSelect} />)}
        {name === 'bakery' && (
          <div className={styles.group}>
            <p className={styles.title}>동네로 바로 찾기</p>
            <div className={styles.districts}>
              {DISTRICTS.map((district) => (
                <Link key={district} to={`/bakery-explore?district=${district}`} className={styles.district} onClick={onSelect}>
                  {district}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function LinkGroup({ group, onSelect }: { group: MenuGroup; onSelect: () => void }) {
  return (
    <div className={styles.group}>
      <p className={styles.title}>{group.title}</p>
      <ul className={`${styles.links} ${group.title === '코스 보기' ? styles.courseLinks : ''}`}>
        {group.links.map(({ icon, label, description, to }) => (
          <li key={label}>
            <Link to={to} className={styles.link} onClick={onSelect}>
              <Icon src={icon} size={24} />
              <span>
                <strong className={styles.label}>{label}</strong>
                <span className={styles.description}>{description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MegaMenu
