import { useEffect, useState } from 'react'

/** 값이 잠시 멈출 때까지 기다린다. 글자를 칠 때마다 서버에 묻지 않으려고 쓴다. */
export function useDebounced<T>(value: T, delay = 300) {
  const [settled, setSettled] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return settled
}
