import { buttonClass } from '../../../../shared/components/Button/buttonClass'
import { BREADS, type BreadKind } from '../../../../shared/lib/bread'
import { rememberReturnPath } from '../../returnPath'
import styles from './LoginPanel.module.css'

const PICTURES: { bread: BreadKind; size: number }[] = [
  { bread: 'baked_treats', size: 104 },
  { bread: 'soft_bread', size: 130 },
  { bread: 'cakes_desserts', size: 104 },
]

interface LoginPanelProps {
  reason: string
  /** 로그인한 뒤 돌아갈 주소. 없으면 지금 보는 화면으로 돌아온다. */
  returnPath?: string
}

function LoginPanel({ reason, returnPath }: LoginPanelProps) {
  return (
    <div>
      <div className={styles.breads}>
        {PICTURES.map(({ bread, size }) => <img key={bread} src={BREADS[bread].image} width={size} height={size} alt="" />)}
      </div>
      <div className={styles.body}>
        <h1 className={styles.title}>빵지순례, 같이 갈까요?</h1>
        <p className="muted">{reason}</p>
        <a
          className={buttonClass({ variant: 'secondary', size: 'large', className: styles.google })}
          href="/oauth2/authorization/google"
          onClick={() => rememberReturnPath(returnPath ?? window.location.pathname + window.location.search)}
        >
          Google로 계속하기
        </a>
        <p className={styles.note}>처음이라면 바로 가입돼요. 비밀번호는 필요 없어요.</p>
      </div>
    </div>
  )
}

export default LoginPanel
