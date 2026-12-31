import closeIcon from '../../../../assets/icons/close.svg'
import linkIcon from '../../../../assets/icons/link.svg'
import routeIcon from '../../../../assets/icons/route.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import IconButton from '../../../../shared/components/IconButton/IconButton'
import type { Attachments } from './useAttachments'
import styles from './AttachedList.module.css'

/** 글에 붙인 것들. 하나씩 뺄 수 있다. */
function AttachedList({ attachments }: { attachments: Attachments }) {
  const { links, course, empty } = attachments
  if (empty) return null

  return (
    <div className={styles.attached}>
      {course && <AttachedRow icon={routeIcon} text={course.title} onRemove={() => attachments.setCourse(null)} />}
      {links.map((link) => <AttachedRow key={link} icon={linkIcon} text={link} onRemove={() => attachments.removeLink(link)} />)}
    </div>
  )
}

function AttachedRow({ icon, text, onRemove }: { icon: string; text: string; onRemove: () => void }) {
  return (
    <div className={styles.row}>
      <Icon src={icon} />
      <span className={styles.text}>{text}</span>
      <IconButton icon={closeIcon} iconSize={18} label={`${text} 빼기`} onClick={onRemove} />
    </div>
  )
}

export default AttachedList
