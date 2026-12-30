import type { BreadKind } from '../../shared/lib/bread'
import type { Author } from '../../shared/types/author'

/** 프로필에 보이는 내용 */
export interface Profile extends Author {
  introduction: string
  favoriteBreads: BreadKind[]
  /** 취향 태그. 정해진 것 말고 직접 적은 것도 들어 있다. */
  traits: string[]
}

export interface UserProfile extends Profile {
  followerCount: number
  followingCount: number
  /** 내가 이 사람을 팔로우하고 있는지 */
  isFollowing: boolean
}

/** 프로필 화면에서 고칠 수 있는 것. 사진 올리기는 아직 없다. */
export type ProfileInput = Omit<Profile, 'userId' | 'photoUrl'>
