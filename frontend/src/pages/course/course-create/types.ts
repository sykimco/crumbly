export type TransportType =
    | 'WALK'
    | 'TRANSIT'
    | 'CAR'

export type BakerySummary = {
  id: number
  name: string
  image?: string
  address: string
  tags?: string[]
}

export type CourseMapBakery = BakerySummary & {
  x: number
  y: number
}