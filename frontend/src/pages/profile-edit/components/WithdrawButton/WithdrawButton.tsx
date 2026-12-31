import { useState } from 'react'
import { withdraw } from '../../../../features/auth/api'
import Button from '../../../../shared/components/Button/Button'
import ConfirmDialog from '../../../../shared/components/ConfirmDialog/ConfirmDialog'

function WithdrawButton() {
  const [asking, setAsking] = useState(false)

  return (
    <>
      <Button variant="text" onClick={() => setAsking(true)}>탈퇴하기</Button>
      {asking && (
        <ConfirmDialog
          title="정말 탈퇴할까요?"
          message="내 코스, 글, 댓글, 리뷰, 사진이 모두 지워지고 되돌릴 수 없어요. 다른 사람이 가져간 코스는 그 사람에게 남아요."
          confirmLabel="탈퇴하기"
          onConfirm={withdraw}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}

export default WithdrawButton
