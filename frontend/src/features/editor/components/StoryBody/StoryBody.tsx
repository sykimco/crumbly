import { lazy, Suspense } from 'react'
import styles from './StoryBody.module.css'

/** 서식을 그리는 데 편집기가 필요해서 글을 볼 때만 내려받는다. */
const RichText = lazy(() => import('../RichText/RichText'))

/** 블로그처럼 쓴 글을 서식과 사진까지 보여준다. content가 없는 옛 글은 text를 그대로 보여준다. */
function StoryBody({ text, content }: { text: string; content: string | null }) {
  return (
    <div className={styles.story}>
      {content ? <Suspense fallback={text}><RichText content={content} /></Suspense> : text}
    </div>
  )
}

export default StoryBody
