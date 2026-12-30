/*
 * 프로필·팔로우·리뷰 API가 생기기 전까지 쓰는 예시 데이터. 새로고침하면 처음 상태로 돌아간다.
 * features 안의 api 파일만 이 파일을 읽는다.
 */
import { BREAD_KINDS, type BreadKind } from '../lib/bread'
import type { Author } from '../types/author'

export interface SamplePerson extends Author {
  introduction: string
  favoriteBreads: BreadKind[]
  traits: string[]
  followerCount: number
  followingCount: number
}

/** 예시 데이터에서 'me'는 지금 로그인한 사용자다. */
export type SampleAuthorId = number | 'me'

/** 로그인한 사용자. 닉네임은 세션에서 받은 값으로 바꾼다. */
export const sampleMe: SamplePerson = {
  userId: -1,
  nickname: '나',
  avatar: 'morning',
  photoUrl: null,
  introduction: '',
  favoriteBreads: ['morning', 'pastry'],
  traits: ['담백한', '쫄깃한'],
  followerCount: 4,
  followingCount: 3,
}

const others: SamplePerson[] = [
  { userId: 9001, nickname: '민지', avatar: 'pastry', photoUrl: null, introduction: '빵집은 문 열 때 가는 편이에요', favoriteBreads: ['pastry', 'morning'], traits: ['겉바속촉', '바삭한'], followerCount: 42, followingCount: 18 },
  { userId: 9002, nickname: '도윤', avatar: 'campagne', photoUrl: null, introduction: '소금빵 한 우물만 팝니다', favoriteBreads: ['morning'], traits: ['짭짤고소'], followerCount: 31, followingCount: 12 },
  { userId: 9003, nickname: '하린', avatar: 'cake', photoUrl: null, introduction: '예쁜 빵이 맛도 좋아요', favoriteBreads: ['cake', 'cookie'], traits: ['달콤한', '상큼한'], followerCount: 56, followingCount: 23 },
  { userId: 9004, nickname: '서준', avatar: 'snack', photoUrl: null, introduction: '대전역에서 시작하는 빵지순례', favoriteBreads: ['snack', 'pastry'], traits: ['짭짤고소'], followerCount: 74, followingCount: 9 },
  { userId: 9005, nickname: '지우', avatar: 'cookie', photoUrl: null, introduction: '', favoriteBreads: ['morning'], traits: [], followerCount: 12, followingCount: 15 },
  { userId: 9006, nickname: '은서', avatar: 'snack', photoUrl: null, introduction: '아이와 천천히 다녀요', favoriteBreads: ['campagne'], traits: ['담백한'], followerCount: 28, followingCount: 20 },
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

export function findSampleAuthor(authorId: SampleAuthorId): Author {
  const { userId, nickname, avatar, photoUrl } = authorId === 'me' ? sampleMe : findSamplePerson(authorId)
  return { userId, nickname, avatar, photoUrl }
}

/**
 * 서버가 준 회원에게 프로필 그림을 붙인다. 프로필 API가 없어서, 처음 보는 회원은 그림을 하나 정해 기억한다.
 * 내 닉네임은 이 탭에서 고친 값을 먼저 쓴다.
 */
export function toAuthor({ userId, nickname }: Pick<Author, 'userId' | 'nickname'>): Author {
  if (userId !== sampleMe.userId && !others.some((person) => person.userId === userId)) {
    others.push({
      userId, nickname, avatar: BREAD_KINDS[userId % BREAD_KINDS.length], photoUrl: null,
      introduction: '', favoriteBreads: [], traits: [], followerCount: 0, followingCount: 0,
    })
  }
  return findSampleAuthor(userId)
}
