import type { Post } from '../../types'
import PostCard from '../PostCard/PostCard'
import styles from './PostGrid.module.css'

interface PostGridProps {
  posts: Post[]
  onLike: (post: Post, liked: boolean) => void
}

function PostGrid({ posts, onLike }: PostGridProps) {
  return (
    <ul className={styles.grid}>
      {posts.map((post) => <li key={post.postId}><PostCard post={post} onLike={(liked) => onLike(post, liked)} /></li>)}
    </ul>
  )
}

export default PostGrid
