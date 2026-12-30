import BreadImage from '../../../../shared/components/BreadImage/BreadImage'
import Button from '../../../../shared/components/Button/Button'
import { BREADS, type BreadName } from '../../../../shared/lib/bread'
import styles from './BakeryHero.module.css'

interface BakeryHeroProps {
  name: string
  district?: string
  introduction?: string
  imageUrl: string | null
  bread: BreadName
  onAdd: () => void
}

function BakeryHero({ name, district, introduction, imageUrl, bread, onAdd }: BakeryHeroProps) {
  return (
    <section className={styles.hero} style={{ backgroundColor: BREADS[bread].tile }}>
      <div className={styles.text}>
        {district && <p className={styles.district}>{district}</p>}
        <h1 className={styles.name}>{name}</h1>
        {introduction && <p className={styles.introduction}>{introduction}</p>}
        <Button className={styles.add} onClick={onAdd}>코스에 담기</Button>
      </div>
      <div className={styles.picture}>
        {imageUrl ? <img className={styles.photo} src={imageUrl} alt="" /> : <BreadImage bread={bread} size={260} />}
      </div>
    </section>
  )
}

export default BakeryHero
