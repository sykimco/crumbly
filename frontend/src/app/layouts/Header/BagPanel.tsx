import { useNavigate } from 'react-router'
import closeIcon from '../../../assets/icons/close.svg'
import { useRequireLogin } from '../../../features/auth/loginPrompt'
import { useBag } from '../../../features/bakery/bag'
import Button from '../../../shared/components/Button/Button'
import ButtonLink from '../../../shared/components/Button/ButtonLink'
import Cover from '../../../shared/components/Cover/Cover'
import IconButton from '../../../shared/components/IconButton/IconButton'
import { formatPlace } from '../../../shared/lib/region'
import styles from './BagPanel.module.css'

/** 담은 빵집 목록. 여기서 바로 코스 만들기로 이어진다. */
function BagPanel({ onClose }: { onClose: () => void }) {
  const navigate = useNavigate()
  const requireLogin = useRequireLogin()
  const { bakeries, toggle } = useBag()

  function handleCreate() {
    onClose()
    if (!requireLogin('코스를 만들려면 로그인이 필요해요.')) return
    navigate(`/course/create?bakeries=${bakeries.map((bakery) => bakery.bakeryId).join(',')}`)
  }

  return (
    <section className={styles.panel} aria-label="담은 빵집">
      <div className={styles.heading}>
        <h2 className={styles.title}>담은 빵집 <span className={styles.count}>{bakeries.length}</span></h2>
        <IconButton icon={closeIcon} label="닫기" onClick={onClose} />
      </div>

      {bakeries.length === 0 ? (
        <>
          <p className={styles.empty}>아직 담은 빵집이 없어요. 가고 싶은 빵집을 담아보세요.</p>
          <ButtonLink variant="secondary" className={styles.action} to="/bakery-explore">지도에서 찾기</ButtonLink>
        </>
      ) : (
        <>
          <ul className={styles.list}>
            {bakeries.map((bakery) => (
              <li key={bakery.bakeryId} className={styles.bakery}>
                <Cover imageUrl={null} breadSize={39} className={styles.picture} />
                <span className={styles.text}>
                  <strong className={styles.name}>{bakery.name}</strong>
                  <span className={styles.district}>{formatPlace(bakery)}</span>
                </span>
                <IconButton icon={closeIcon} iconSize={18} label={`${bakery.name} 빼기`} onClick={() => toggle(bakery)} />
              </li>
            ))}
          </ul>
          <Button className={styles.action} onClick={handleCreate}>이 빵집들로 코스 만들기</Button>
        </>
      )}
    </section>
  )
}

export default BagPanel
