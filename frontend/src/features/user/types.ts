import type { BreadKind } from '../../shared/lib/bread'
import type { Author } from '../../shared/types/author'

export interface UserProfile extends Author {
  introduction: string
  favoriteBreads: BreadKind[]
  /** 취향 태그. 정해진 것 말고 직접 적은 것도 들어 있다. */
  traits: string[]
  followerCount: number
  followingCount: number
  isMe: boolean
  /** 내가 이 사람을 팔로우하고 있는지 */
  isFollowing: boolean
}

export type ProfileInput = Pick<
  UserProfile,
  'nickname' | 'avatar' | 'photoUrl' | 'introduction' | 'favoriteBreads' | 'traits'
>
