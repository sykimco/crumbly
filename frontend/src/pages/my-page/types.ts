export type ActivityItem = {
  label: string
  value: number
  unit: string
  path: string
}

export type StampPreviewItem = {
  id: number
  bakeryName: string
  imageSrc?: string
  visitedAt?: string
  visited: boolean
}

export type MyCourseCardItem = {
  id: number
  title: string
  description: string
  imageSrc?: string
  bakeryCount: number
  savedCount: number
}

export type FavoriteBakeryCardItem = {
  id: number
  name: string
  description: string
  imageSrc?: string
  tags: string[]
}