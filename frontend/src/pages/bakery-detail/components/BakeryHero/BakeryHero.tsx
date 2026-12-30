import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import Button from '../../../../shared/components/Button/Button'
import { BREADS, type BreadName } from '../../../../shared/lib/bread'
import styles from './BakeryHero.module.css'

interface BakeryHeroProps {
  name: string
  district: string
  introduction?: string
  imageUrl: string | null
  bread: BreadName
  closed: boolean
  onAdd: () => void
}

function BakeryHero({ name, district, introduction, imageUrl, bread, closed, onAdd }: BakeryHeroProps) {
  return (
    <section className={styles.hero} style={{ backgroundColor: BREADS[bread].tile }}>
      <div className={styles.text}>
        <p className={styles.district}>{district}</p>
        <h1 className={styles.name}>{name}</h1>
        {introduction && <p className={styles.introduction}>{introduction}</p>}
        {closed
          ? <p className={styles.closed}>지금은 문 닫은 곳이에요.</p>
          : <Button className={styles.add} onClick={onAdd}>코스에 담기</Button>}
      </div>
      <div className={styles.picture}>
        {imageUrl ? <img className={styles.photo} src={imageUrl} alt="" /> : <BreadImage bread={bread} size={260} />}
      </div>
    </section>
  )
}

export default BakeryHero
