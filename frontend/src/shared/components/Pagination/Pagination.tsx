import Button from '../Button/Button'
import styles from './Pagination.module.css'

interface PaginationProps {
  /** 0부터 센다. */
  page: number
  size: number
  total: number
  onChange: (page: number) => void
}

/** 나눠서 보는 목록의 아래. 한 쪽에 다 들어가면 개수만 적는다. */
function Pagination({ page, size, total, onChange }: PaginationProps) {
  const last = Math.max(Math.ceil(total / size) - 1, 0)
  return (
    <div className={styles.pages}>
      <span>{total === 0 ? '0개' : `${total.toLocaleString()}개 중 ${page * size + 1}–${Math.min((page + 1) * size, total)}`}</span>
      {last > 0 && (
        <div className={styles.buttons}>
          <Button variant="secondary" disabled={page === 0} onClick={() => onChange(page - 1)}>이전</Button>
          <Button variant="secondary" disabled={page >= last} onClick={() => onChange(page + 1)}>다음</Button>
        </div>
      )}
    </div>
  )
}

export default Pagination
