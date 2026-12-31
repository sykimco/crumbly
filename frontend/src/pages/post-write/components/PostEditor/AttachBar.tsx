import linkIcon from '../../../../assets/icons/link.svg'
import routeIcon from '../../../../assets/icons/route.svg'
import Icon from '../../../../shared/components/Icon/Icon'
import { MAX_LINKS, type Attachments } from './useAttachments'
import styles from './AttachBar.module.css'

interface AttachBarProps {
  attachments: Attachments
  onLink: () => void
  onCourse: () => void
}

/** 링크와 코스를 붙이는 버튼. 몇 개 붙였는지도 보여준다. */
function AttachBar({ attachments, onLink, onCourse }: AttachBarProps) {
  const { links, course } = attachments

  return (
    <div className={styles.bar}>
      <button type="button" className={styles.button} disabled={links.length === MAX_LINKS} onClick={onLink}>
        <Icon src={linkIcon} size={18} />링크 {links.length}/{MAX_LINKS}
      </button>
      <button type="button" className={styles.button} onClick={onCourse}>
        <Icon src={routeIcon} size={18} />코스 {course ? 1 : 0}/1
      </button>
    </div>
  )
}

export default AttachBar
