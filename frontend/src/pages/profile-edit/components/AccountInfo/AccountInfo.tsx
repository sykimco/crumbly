import Field from '../../../../shared/components/Field/Field'
import styles from './AccountInfo.module.css'

function AccountInfo() {
  return (
    <Field label="로그인 계정">
      <p className={styles.account}>
        <strong>Google 계정</strong>
        <span className={styles.note}>나에게만 보이고 바꿀 수 없어요</span>
      </p>
    </Field>
  )
}

export default AccountInfo
