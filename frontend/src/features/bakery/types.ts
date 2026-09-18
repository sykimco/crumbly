export type BakerySummary = {
    bakeryId: number
    name: string
    address: string
    district: string
    imageUrl: string|null
    latitude: number //위도: 남북위치
    longitude: number//경도: 동서위치
}

export type BakeryDetail = {
  bakeryId: number
  name: string
  imageUrl: string | null
  phoneNumber: string | null
  address: string
}