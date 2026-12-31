import { http } from '../../shared/api/http'
import type { Post, PostComment, PostInput, PostScope } from './types'

/** 목록은 모두 최근에 쓴 글부터 준다. */
export async function getPosts(scope: PostScope, signal?: AbortSignal): Promise<Post[]> {
  const path = scope === 'following' ? '/api/users/me/following-posts' : '/api/posts'
  const { data } = await http.get<Post[]>(path, { signal })
  return data
}

export async function getPostsOf(userId: number, signal?: AbortSignal): Promise<Post[]> {
  const { data } = await http.get<Post[]>(`/api/users/${userId}/posts`, { signal })
  return data
}

export async function getPost(postId: number, signal?: AbortSignal): Promise<Post> {
  const { data } = await http.get<Post>(`/api/posts/${postId}`, { signal })
  return data
}

export async function addPost(input: PostInput): Promise<Post> {
  const { data } = await http.post<Post>('/api/posts', input)
  return data
}

export async function editPost(postId: number, input: PostInput): Promise<Post> {
  const { data } = await http.put<Post>(`/api/posts/${postId}`, input)
  return data
}

export async function deletePost(postId: number) {
  await http.delete(`/api/posts/${postId}`)
}

/** 좋아요를 누르거나 취소하고, 바뀐 글을 돌려준다. */
export async function setPostLiked(post: Post, liked: boolean): Promise<Post> {
  const path = `/api/posts/${post.postId}/like`
  await (liked ? http.put(path) : http.delete(path))
  return { ...post, liked, likeCount: post.likeCount + Number(liked) - Number(post.liked) }
}

/** 먼저 쓴 댓글부터 준다. */
export async function getPostComments(postId: number, sort: 'RECENT' | 'LIKES' = 'RECENT', signal?: AbortSignal): Promise<PostComment[]> {
  const { data } = await http.get<PostComment[]>(`/api/posts/${postId}/comments`, { params: { sort }, signal })
  return data
}

export async function addPostComment(postId: number, text: string): Promise<PostComment> {
  const { data } = await http.post<PostComment>(`/api/posts/${postId}/comments`, { text })
  return data
}

export async function editPostComment(postId: number, commentId: number, text: string): Promise<PostComment> {
  const { data } = await http.put<PostComment>(`/api/posts/${postId}/comments/${commentId}`, { text })
  return data
}

export async function deletePostComment(postId: number, commentId: number) {
  await http.delete(`/api/posts/${postId}/comments/${commentId}`)
}

export async function setPostCommentLiked(postId: number, commentId: number, liked: boolean): Promise<PostComment> {
  const path = `/api/posts/${postId}/comments/${commentId}/like`
  const { data } = await (liked ? http.put<PostComment>(path) : http.delete<PostComment>(path))
  return data
}
