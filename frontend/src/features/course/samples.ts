/* 코스 API가 생기기 전까지 쓰는 예시 데이터. 빵집은 V7 마이그레이션의 예시 네 곳이다. */
import coursePhoto from '../../assets/samples/course-photo.jpg' // CC0, 촬영 Rachel Michetti
import type { SampleAuthorId } from '../../shared/samples/people'
import type { Course, CourseBakery, CourseStop } from './types'

export type StoredCourse = Omit<Course, 'author' | 'source'> & {
  authorId: SampleAuthorId
  sourceCourseId: number | null
}

export interface StoredComment {
  commentId: number
  courseId: number
  authorId: SampleAuthorId
  writtenOn: string
  text: string
}

const crumble: CourseBakery = { bakeryId: 1, name: '크럼블 베이커리', district: '중구', latitude: 36.3271, longitude: 127.4275 }
const soso: CourseBakery = { bakeryId: 2, name: '소소한 빵집', district: '서구', latitude: 36.351, longitude: 127.378 }
const ppanggeut: CourseBakery = { bakeryId: 3, name: '빵긋 베이커리', district: '유성구', latitude: 36.362, longitude: 127.356 }
const today: CourseBakery = { bakeryId: 4, name: '오늘의 빵', district: '동구', latitude: 36.332, longitude: 127.44 }

const stop = (bakery: CourseBakery, arrivedAt: string | null = null, waitMinutes: number | null = null, tip = ''): CourseStop =>
  ({ ...bakery, arrivedAt, waitMinutes, tip })

const base = { introduction: '', tags: [], coverImageUrl: null, liked: false, sourceCourseId: null, viewCount: 0, likeCount: 0 }

export const sampleCourses: StoredCourse[] = [
  {
    ...base, courseId: 101, authorId: 9001, title: '원도심 걸어서 두 곳', transport: 'WALK', visitedOn: '2026-12-20', isPublic: true,
    kinds: ['morning', 'pastry'], tags: ['원도심', '오전출발'],
    coverImageUrl: coursePhoto, viewCount: 128, likeCount: 24,
    stops: [
      stop(crumble, '10:00', 25, '문 여는 시간에 맞춰 갔는데도 줄이 있었어요. 소금빵은 갓 나온 걸로 받았어요.'),
      stop(today, '10:50', 0, '앉을 자리가 있어서 여기서 쉬었어요. 크루아상은 데워달라고 하세요.'),
    ],
  },
  {
    ...base, courseId: 102, authorId: 9002, title: '둔산에서 유성까지 소금빵 찾기', transport: 'TRANSIT', visitedOn: '2026-12-14', isPublic: true,
    kinds: ['morning'], tags: ['비교'],
    viewCount: 96, likeCount: 15,
    stops: [stop(soso, '11:00', 15, '소금빵은 한 사람에 세 개까지만 팔아요.'), stop(ppanggeut, '12:10', 0)],
  },
  {
    ...base, courseId: 103, authorId: 9003, title: '대전 한 바퀴 네 곳', transport: 'CAR', visitedOn: '2026-12-07', isPublic: true,
    kinds: ['morning', 'cake'], tags: ['당일치기', '주차편한'],
    viewCount: 73, likeCount: 9,
    stops: [
      stop(crumble, '09:30', 5), stop(today, '10:20', 0),
      stop(soso, '11:30', 20, '점심 지나니 줄이 짧아졌어요.'), stop(ppanggeut, '13:00', 0, '주차할 자리가 넉넉해요.'),
    ],
  },
  {
    ...base, courseId: 104, authorId: 9004, title: '대전역 도착하고 반나절', transport: 'TRANSIT', visitedOn: '2026-11-30', isPublic: true,
    kinds: ['snack'], tags: ['기차여행'],
    viewCount: 214, likeCount: 38,
    stops: [stop(today, '08:10', 0, '아침 여덟 시에 가면 거의 다 나와 있어요.'), stop(crumble, '09:20', 10)],
  },
  {
    ...base, courseId: 105, authorId: 9005, title: '소금빵만 비교하기', transport: 'TRANSIT', visitedOn: '2026-11-23', isPublic: true,
    kinds: ['morning'], tags: ['비교', '짧은코스'],
    viewCount: 88, likeCount: 12,
    stops: [stop(crumble, '10:20', 5, '문 열자마자 가면 식빵까지 고를 수 있어요.'), stop(soso, '11:40', 10)],
  },
  {
    ...base, courseId: 106, authorId: 9006, title: '아이랑 천천히 두 곳', transport: 'CAR', visitedOn: '2026-11-16', isPublic: true,
    kinds: ['campagne'], tags: ['아이와함께'],
    viewCount: 105, likeCount: 17,
    stops: [stop(ppanggeut, '10:30', 0, '유아차가 들어갈 만큼 통로가 넓어요.'), stop(soso, null, null)],
  },
  {
    ...base, courseId: 201, authorId: 'me', title: '새해 첫 빵지순례', transport: 'WALK', visitedOn: null, isPublic: false,
    kinds: ['morning'], tags: ['원도심'],
    sourceCourseId: 101, stops: [stop(crumble), stop(today)],
  },
  {
    ...base, courseId: 202, authorId: 'me', title: '연말 둔산 반나절', transport: 'TRANSIT', visitedOn: null, isPublic: false,
    kinds: ['cookie'],
    stops: [stop(soso), stop(ppanggeut)],
  },
  {
    ...base, courseId: 203, authorId: 'me', title: '유성 빵 산책', transport: 'TRANSIT', visitedOn: '2026-11-22', isPublic: true,
    kinds: ['campagne', 'cookie'], tags: ['오후산책'],
    viewCount: 82, likeCount: 14, stops: [stop(ppanggeut, '14:00', 0, '오후에도 베이글이 남아 있었어요.'), stop(soso, '15:10', 5)],
  },
  {
    ...base, courseId: 204, authorId: 'me', title: '퇴근길 한 곳', transport: 'WALK', visitedOn: '2026-11-05', isPublic: false,
    kinds: ['pastry'],
    stops: [stop(today, '18:40', 0)],
  },
]

export const sampleComments: StoredComment[] = [
  { commentId: 1, courseId: 101, authorId: 9002, writtenOn: '2026-12-23', text: '평일 오전에도 줄이 길까요? 다음 주에 가려고요.' },
  { commentId: 2, courseId: 101, authorId: 9003, writtenOn: '2026-12-27', text: '토요일에 그대로 따라갔어요. 11시 전에 소금빵이 다 나갔어요.' },
]
