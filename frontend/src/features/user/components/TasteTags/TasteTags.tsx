import HashTags from '../../../../shared/components/HashTags/HashTags'
import Tag from '../../../../shared/components/Tag/Tag'
import { BREADS } from '../../../../shared/lib/bread'
import type { ProfileInput } from '../../types'
import styles from './TasteTags.module.css'

/** 좋아하는 빵과 취향 태그 */
function TasteTags({ favoriteBreads, traits }: Pick<ProfileInput, 'favoriteBreads' | 'traits'>) {
  if (favoriteBreads.length + traits.length === 0) return null
  return (
    <div className={styles.tags}>
      {favoriteBreads.map((bread) => <Tag key={bread} tone="white">{BREADS[bread].label}</Tag>)}
      <HashTags tags={traits} />
    </div>
  )
}

export default TasteTags
