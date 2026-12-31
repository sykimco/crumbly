import { isAxiosError } from 'axios'
import { http } from '../../shared/api/http'
import type { Person, ProfileInput, UserProfile } from './types'

export async function getUser(userId: number): Promise<UserProfile> {
  const { data } = await http.get<UserProfile>(`/api/users/${userId}`)
  return data
}

export async function getMyProfile(): Promise<UserProfile> {
  const { data } = await http.get<UserProfile>('/api/users/me')
  return data
}

/** 저장한 프로필을 돌려준다. 다른 사람이 쓰는 닉네임이면 저장하지 않고 'taken'을 돌려준다. */
export async function updateMyProfile({ photo, ...input }: ProfileInput): Promise<UserProfile | 'taken'> {
  try {
    await http.put('/api/users/me', input)
  } catch (cause) {
    if (isAxiosError(cause) && cause.response?.status === 409) return 'taken'
    throw cause
  }
  if (photo) await http.put('/api/users/me/photo', photo, { headers: { 'Content-Type': 'image/jpeg' } })
  if (photo === null) await http.delete('/api/users/me/photo')
  return getMyProfile()
}

/** 나를 팔로우하는 사람 */
export async function getFollowers(): Promise<Person[]> {
  const { data } = await http.get<Person[]>('/api/users/me/followers')
  return data
}

/** 내가 팔로우하는 사람 */
export async function getFollowings(): Promise<Person[]> {
  const { data } = await http.get<Person[]>('/api/users/me/followings')
  return data
}

export async function setFollowing(userId: number, following: boolean): Promise<UserProfile> {
  const path = `/api/users/${userId}/follow`
  const { data } = await (following ? http.put<UserProfile>(path) : http.delete<UserProfile>(path))
  return data
}
