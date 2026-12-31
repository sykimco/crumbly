import { useState } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { setPostLiked } from './postApi'
import type { Post } from './types'

/** 글 목록을 불러오고, 좋아요를 목록에 반영한다. */
export function usePosts(load: (signal: AbortSignal) => Promise<Post[]>, key: string) {
  const { data: posts, failed, setData } = useAsync(load, key)
  const [likeFailed, setLikeFailed] = useState(false)

  return {
    posts,
    failed,
    likeFailed,
    like: async (post: Post, liked: boolean) => {
      setLikeFailed(false)
      try {
        const changed = await setPostLiked(post, liked)
        setData((posts ?? []).map((item) => (item.postId === post.postId ? changed : item)))
      } catch {
        setLikeFailed(true)
      }
    },
  }
}
