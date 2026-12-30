/** 고른 값이면 빼고, 아니면 넣는다. 하나만 고를 때는 바꿔 끼우고, 가득 찼으면 그대로 둔다. */
export function toggleValue<T>(values: T[], value: T, max = Infinity) {
  if (values.includes(value)) return values.filter((item) => item !== value)
  if (max === 1) return [value]
  return values.length < max ? [...values, value] : values
}
