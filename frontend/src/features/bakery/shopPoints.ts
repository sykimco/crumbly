import type { ShopPoint } from './types'

export const SHOP_POINTS: Record<ShopPoint, string> = {
  VARIETY: '종류가 다양해요',
  KIND: '친절해요',
  CLEAN: '매장이 깨끗해요',
  PARKING: '주차하기 편해요',
  PRICE: '가격이 착해요',
  SEATING: '앉아서 먹기 좋아요',
}

export const SHOP_POINT_OPTIONS = (Object.keys(SHOP_POINTS) as ShopPoint[])
  .map((value) => ({ value, label: SHOP_POINTS[value] }))

export const MAX_SHOP_POINTS = 3
