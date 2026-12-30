import BreadTile from '../../../../shared/components/BreadTile/BreadTile'
import type { CourseAuthor } from '../../types'
import styles from './AuthorButton.module.css'

interface AuthorButtonProps {
  author: CourseAuthor
  onClick: (userId: number) => void
}

/** 누르면 화면이 그 사람의 정보 창을 띄운다. */
function AuthorButton({ author, onClick }: AuthorButtonProps) {
  return (
    <button
      type="button"
      className={styles.author}
      aria-label={`${author.nickname} 님 정보 보기`}
      onClick={() => onClick(author.userId)}
    >
      <BreadTile bread={author.avatar} size={36} breadSize={26} shape="circle" />
      {author.nickname}
    </button>
  )
}

export default AuthorButton
