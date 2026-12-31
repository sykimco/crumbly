import { useState } from 'react'
import { getUsers, type UserSummary } from '../../../../features/user/adminApi'
import MemberCell from '../../../../features/user/components/MemberCell/MemberCell'
import Button from '../../../../shared/components/Button/Button'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'
import SearchField from '../../../../shared/components/SearchField/SearchField'
import { useAsync } from '../../../../shared/hooks/useAsync'
import { useDebounced } from '../../../../shared/hooks/useDebounced'
import { grantAdmin, type AdminMember } from '../../api'
import styles from './AdminAdder.module.css'

const MAX_RESULTS = 5

interface AdminAdderProps {
  admins: AdminMember[]
  onChanged: () => Promise<void>
}

/** 이미 가입한 회원을 찾아 관리자로 만든다. */
function AdminAdder({ admins, onChanged }: AdminAdderProps) {
  const [keyword, setKeyword] = useState('')
  const [adding, setAdding] = useState<UserSummary | null>(null)
  const searched = useDebounced(keyword.trim())
  const { data: users, failed } = useAsync(
    async (signal) => (searched ? (await getUsers('ALL', searched, 0, signal)).items.slice(0, MAX_RESULTS) : []), searched,
  )
  const isAdmin = (user: UserSummary) => admins.some(({ member }) => member.userId === user.member.userId)

  return (
    <div className={styles.adder}>
      <div className={styles.top}>
        <div>
          <strong className={styles.title}>관리자 추가하기</strong>
          <p className="muted">이미 가입한 사용자만 추가할 수 있어요.</p>
        </div>
        <div className={styles.search}>
          <SearchField label="추가할 사용자 찾기" placeholder="닉네임이나 이메일" value={keyword} onChange={setKeyword} />
        </div>
      </div>
      {failed && <p className="error-text" role="alert">사용자를 찾지 못했어요. 다시 입력해주세요.</p>}
      {searched && users?.length === 0 && <p className="muted">찾는 사용자가 없어요.</p>}
      <ul>
        {users?.map((user) => (
          <li key={user.member.userId} className={styles.user}>
            <MemberCell member={user.member} note={user.email ?? undefined} />
            {isAdmin(user)
              ? <span className="muted">이미 관리자예요</span>
              : <Button onClick={() => setAdding(user)}>권한 주기</Button>}
          </li>
        ))}
      </ul>
      {adding && (
        <ConfirmDialog
          title={`${adding.member.nickname} 님을 관리자로 추가할까요?`}
          message="글을 숨기고, 이용을 제한하고, 다른 관리자를 추가할 수 있게 돼요."
          confirmLabel="권한 주기"
          onConfirm={async () => {
            await grantAdmin(adding.member.userId)
            await onChanged()
            setAdding(null)
            setKeyword('')
          }}
          onClose={() => setAdding(null)}
        />
      )}
    </div>
  )
}

export default AdminAdder
