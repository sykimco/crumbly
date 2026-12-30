/*
 * 사용자·코스 API가 생기기 전까지 쓰는 예시 데이터.
 * features/user/api.ts와 features/course/api.ts만 이 파일을 읽는다. 새로고침하면 처음 상태로 돌아간다.
 */
import type { BreadName } from '../lib/bread'

export interface SamplePerson {
  userId: number
  nickname: string
  avatar: BreadName
  introduction: string
  favoriteBreads: BreadName[]
  followerCount: number
  followingCount: number
}

/** 로그인한 사용자. 닉네임은 세션에서 받은 값으로 바꾼다. */
export const sampleMe: SamplePerson = {
  userId: -1,
  nickname: '나',
  avatar: 'loaf',
  introduction: '',
  favoriteBreads: ['loaf', 'saltBread'],
  followerCount: 4,
  followingCount: 3,
}

const others: SamplePerson[] = [
  { userId: 9001, nickname: '민지', avatar: 'croissant', introduction: '빵집은 문 열 때 가는 편이에요', favoriteBreads: ['croissant', 'saltBread'], followerCount: 42, followingCount: 18 },
  { userId: 9002, nickname: '도윤', avatar: 'saltBread', introduction: '소금빵 한 우물만 팝니다', favoriteBreads: ['saltBread'], followerCount: 31, followingCount: 12 },
  { userId: 9003, nickname: '하린', avatar: 'creamBun', introduction: '예쁜 빵이 맛도 좋아요', favoriteBreads: ['madeleine', 'bagel'], followerCount: 56, followingCount: 23 },
  { userId: 9004, nickname: '서준', avatar: 'soboro', introduction: '대전역에서 시작하는 빵지순례', favoriteBreads: ['soboro', 'croissant'], followerCount: 74, followingCount: 9 },
  { userId: 9005, nickname: '지우', avatar: 'madeleine', introduction: '', favoriteBreads: ['loaf'], followerCount: 12, followingCount: 15 },
  { userId: 9006, nickname: '은서', avatar: 'bagel', introduction: '아이와 천천히 다녀요', favoriteBreads: ['bagel'], followerCount: 28, followingCount: 20 },
]

export const sampleFollowerIds = [9001, 9003, 9005, 9006]
export const sampleFollowingIds = new Set([9001, 9002, 9003])

export function signInSampleMe(userId: number, nickname: string) {
  sampleMe.userId = userId
  sampleMe.nickname = nickname
}

export function signOutSampleMe() {
  sampleMe.userId = -1
}

export function isSignedIn() {
  return sampleMe.userId !== -1
}

export function findSamplePerson(userId: number) {
  const person = userId === sampleMe.userId ? sampleMe : others.find((other) => other.userId === userId)
  if (!person) throw new Error('사용자를 찾을 수 없습니다.')
  return person
}
