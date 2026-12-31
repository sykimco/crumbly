import { Link } from 'react-router'
import Avatar from '../../../../shared/components/Avatar/Avatar'
import type { Author } from '../../../../shared/types/author'
import styles from './MemberCell.module.css'

interface MemberCellProps {
  member: Author
  /** 닉네임 아래의 작은 글자 */
  note?: string
}

/** 관리 화면의 표에 놓는 회원. 누르면 활동 내역으로 간다. */
function MemberCell({ member, note }: MemberCellProps) {
  return (
    <div className={styles.cell}>
      <Avatar bread={member.avatar} photoUrl={member.photoUrl} size="small" />
      <div className={styles.text}>
        <Link to={`/admin/users/${member.userId}`} className={styles.nickname}>{member.nickname}</Link>
        {note && <span className={styles.note}>{note}</span>}
      </div>
    </div>
  )
}

export default MemberCell
