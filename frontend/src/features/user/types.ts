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

/** 팔로워와 팔로잉 목록의 한 사람 */
export type Person = Author & Pick<UserProfile, 'introduction' | 'isFollowing'>

/** 프로필 화면에서 고칠 수 있는 것 */
export type ProfileInput = Omit<Profile, 'userId' | 'photoUrl'> & {
  /** 새로 고른 사진. 빼면 null, 그대로 두면 undefined */
  photo?: Blob | null
}

/** 커뮤니티와 프로필에 보이는 글 */
export interface Post {
  postId: number
  author: Author
  /** 예: '2026-12-31T11:57:00+09:00' */
  writtenAt: string
  /** 쓴 뒤에 고쳤는지 */
  edited: boolean
  /** 관리자가 숨긴 글. 쓴 사람에게만 온다. */
  hidden: boolean
  title: string
  /** 서식을 뺀 글. 목록에는 앞부분만 온다. */
  text: string
  /** 편집기가 만든 서식 있는 글(JSON). 글 하나를 볼 때만 있고, 목록에서는 null */
  content: string | null
  /** 대표 사진. imageUrl로 주소를 만든다. */
  coverImageId: number | null
  links: string[]
  course: AttachedCourse | null
  liked: boolean
  likeCount: number
  commentCount: number
}

/** 글에 붙인 코스 */
export interface AttachedCourse {
  courseId: number
  title: string
  transport: 'WALK' | 'TRANSIT' | 'CAR'
  estimatedMinutes: number
  coverImageId: number | null
  stops: { bakeryId: number; name: string }[]
}

/** 글을 쓰거나 고칠 때 보내는 내용 */
export interface PostInput {
  title: string
  text: string
  content: string
  coverImageId: number | null
  links: string[]
  courseId: number | null
}

export interface PostComment {
  commentId: number
  author: Author
  writtenAt: string
  edited: boolean
  /** 관리자가 숨긴 댓글. 쓴 사람에게만 온다. */
  hidden: boolean
  text: string
  likeCount: number
  liked: boolean
}

/** 모든 사람의 글이나 내가 팔로우하는 사람의 글 */
export type PostScope = 'all' | 'following'
