import styles from './HashTags.module.css'

/** 이미 고른 태그를 글자로 보여준다. */
function HashTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null
  return (
    <span className={styles.tags}>
      {tags.map((tag) => <span key={tag}>#{tag}</span>)}
    </span>
  )
}

export default HashTags
