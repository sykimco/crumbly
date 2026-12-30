import { isAxiosError } from 'axios'
import { http } from '../../shared/api/http'
import { followCounts, followerIds, followingIds } from './samples'
import type { Profile, ProfileInput, UserProfile } from './types'

export async function getUser(userId: number): Promise<UserProfile> {
  const { data } = await http.get<Profile>(`/api/users/${userId}`)
  const counts = followCounts.get(userId) ?? { followerCount: 0, followingCount: 0 }
  return { ...data, ...counts, isFollowing: followingIds.has(userId) }
}

export async function getMyProfile(): Promise<UserProfile> {
  const { data } = await http.get<Profile>('/api/users/me')
  return { ...data, followerCount: followerIds.length, followingCount: followingIds.size, isFollowing: false }
}

/** 다른 사람이 쓰는 닉네임이면 'taken'을 돌려준다. */
export async function updateMyProfile(input: ProfileInput): Promise<'saved' | 'taken'> {
  try {
    await http.put('/api/users/me', input)
    return 'saved'
  } catch (cause) {
    if (isAxiosError(cause) && cause.response?.status === 409) return 'taken'
    throw cause
  }
}

/* 팔로우 API가 생기면 아래 함수의 안쪽만 http 요청으로 바꾼다. */

export async function getFollowers(): Promise<UserProfile[]> {
  return getUsers(followerIds)
}

export async function getFollowings(): Promise<UserProfile[]> {
  return getUsers([...followingIds])
}

export async function setFollowing(userId: number, following: boolean): Promise<UserProfile> {
  if (followingIds.has(userId) !== following) {
    const { followerCount, followingCount } = followCounts.get(userId) ?? { followerCount: 0, followingCount: 0 }
    followCounts.set(userId, { followerCount: followerCount + (following ? 1 : -1), followingCount })
    if (following) followingIds.add(userId)
    else followingIds.delete(userId)
  }
  return getUser(userId)
}

/** 예시 사용자를 넣지 않은 서버에서는 없는 회원이 섞여 있으므로 찾은 사람만 돌려준다. */
async function getUsers(userIds: number[]) {
  const results = await Promise.allSettled(userIds.map(getUser))
  return results.flatMap((result) => (result.status === 'fulfilled' ? [result.value] : []))
}
