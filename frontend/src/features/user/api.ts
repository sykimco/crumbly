/* 프로필·팔로우 API가 생기면 함수 이름과 돌려주는 타입은 두고 안쪽만 http 요청으로 바꾼다. */
import { http } from '../../shared/api/http'
import {
  findSamplePerson, isSignedIn, sampleFollowerIds, sampleFollowingIds, sampleMe, toAuthor, type SamplePerson,
} from '../../shared/samples/people'
import type { ProfileInput, UserProfile } from './types'

export async function getUser(userId: number): Promise<UserProfile> {
  const { data } = await http.get<{ userId: number; nickname: string }>(`/api/users/${userId}`)
  return toProfile(findSamplePerson(toAuthor(data).userId))
}

export async function getMyProfile(): Promise<UserProfile> {
  return toProfile(sampleMe)
}

export async function updateMyProfile(input: ProfileInput): Promise<UserProfile> {
  Object.assign(sampleMe, input)
  return toProfile(sampleMe)
}

export async function getFollowers(): Promise<UserProfile[]> {
  return sampleFollowerIds.map((userId) => toProfile(findSamplePerson(userId)))
}

export async function getFollowings(): Promise<UserProfile[]> {
  return [...sampleFollowingIds].map((userId) => toProfile(findSamplePerson(userId)))
}

export async function setFollowing(userId: number, following: boolean): Promise<UserProfile> {
  const person = findSamplePerson(userId)

  if (sampleFollowingIds.has(userId) !== following) {
    const change = following ? 1 : -1
    if (following) sampleFollowingIds.add(userId)
    else sampleFollowingIds.delete(userId)
    person.followerCount += change
    sampleMe.followingCount += change
  }

  return toProfile(person)
}

function toProfile(person: SamplePerson): UserProfile {
  const signedIn = isSignedIn()
  return {
    ...person,
    isMe: signedIn && person === sampleMe,
    isFollowing: signedIn && sampleFollowingIds.has(person.userId),
  }
}
