export type CourseCategory =
  | 'all'
  | 'popular'
  | 'landmark'
  | 'transit'
  | 'dessert'
  | 'healthy'
  | 'croissant'

export type CourseRegion =
  | 'all'
  | 'junggu'
  | 'seogu'
  | 'yuseonggu'
  | 'donggu'
  | 'daedeokgu'

export type SortOption = 'popular' | 'latest'

export type CourseFilter = {
  category: CourseCategory
  region: CourseRegion
  keyword: string
  sort: SortOption
}

export type SharedCourse = {
  id: number
  title: string
  description: string
  imageSrc?: string
  duration: string
  bakeryCount: number
  likeCount: number
  tags: string[]
  author: string
  sharedAt: string
  category: Exclude<CourseCategory, 'all'>
  region: Exclude<CourseRegion, 'all'>
}