/*
 * 팔로우 API가 생기기 전까지 쓰는 예시 데이터. 새로고침하면 처음 상태로 돌아간다.
 * 번호는 서버가 넣는 예시 사용자(SampleCourseLoader)와 같다.
 */

/** 나를 팔로우하는 사람과 내가 팔로우하는 사람 */
export const followerIds = [9001, 9003, 9005, 9006]
export const followingIds = new Set([9001, 9002, 9003])

export interface FollowCounts {
  followerCount: number
  followingCount: number
}

/** 다른 사람의 팔로워와 팔로잉 수 */
export const followCounts = new Map<number, FollowCounts>([
  [9001, { followerCount: 42, followingCount: 18 }],
  [9002, { followerCount: 31, followingCount: 12 }],
  [9003, { followerCount: 56, followingCount: 23 }],
  [9004, { followerCount: 74, followingCount: 9 }],
  [9005, { followerCount: 12, followingCount: 15 }],
  [9006, { followerCount: 28, followingCount: 20 }],
])
