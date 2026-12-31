/** 나눠서 보는 목록의 한 쪽. page는 0부터 센다. */
export interface Page<T> {
  items: T[]
  total: number
  page: number
  size: number
}
