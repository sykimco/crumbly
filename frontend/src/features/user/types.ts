import type { BreadName } from '../../shared/lib/bread'

export interface UserProfile {
  userId: number
  nickname: string
  avatar: BreadName
  introduction: string
  favoriteBreads: BreadName[]
  followerCount: number
  followingCount: number
  isMe: boolean
  /** 내가 이 사람을 팔로우하고 있는지 */
  isFollowing: boolean
}

export type ProfileInput = Pick<UserProfile, 'nickname' | 'avatar' | 'introduction' | 'favoriteBreads'>
