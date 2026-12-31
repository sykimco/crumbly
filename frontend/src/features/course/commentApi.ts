import { http } from '../../shared/api/http'
import type { CourseComment } from './types'

export type CommentSort = 'RECENT' | 'LIKES'

export async function getComments(courseId: number, sort: CommentSort = 'RECENT', signal?: AbortSignal): Promise<CourseComment[]> {
  const { data } = await http.get<CourseComment[]>(`/api/courses/${courseId}/comments`, { params: { sort }, signal })
  return data
}

export async function addComment(courseId: number, text: string): Promise<CourseComment> {
  const { data } = await http.post<CourseComment>(`/api/courses/${courseId}/comments`, { text })
  return data
}

export async function editComment(courseId: number, commentId: number, text: string): Promise<CourseComment> {
  const { data } = await http.put<CourseComment>(`/api/courses/${courseId}/comments/${commentId}`, { text })
  return data
}

export async function deleteComment(courseId: number, commentId: number) {
  await http.delete(`/api/courses/${courseId}/comments/${commentId}`)
}

export async function setCommentLiked(courseId: number, commentId: number, liked: boolean): Promise<CourseComment> {
  const path = `/api/courses/${courseId}/comments/${commentId}/like`
  const { data } = await (liked ? http.put<CourseComment>(path) : http.delete<CourseComment>(path))
  return data
}
