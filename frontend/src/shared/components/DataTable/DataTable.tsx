import type { ReactNode } from 'react'
import styles from './DataTable.module.css'

interface DataTableProps {
  label: string
  /** width는 표 전체에서 차지하는 비율. 예: '30%'. 이름이 없는 칸은 화면 낭독기만 읽는 이름을 hiddenLabel에 적는다. */
  columns: { label?: string; hiddenLabel?: string; width: string }[]
  /** tr과 td로 적은 줄 */
  children: ReactNode
  /** 줄이 하나도 없을 때 보여줄 말. 줄이 있으면 넣지 않는다. */
  empty?: string | false
}

/** 여러 줄을 견주어 보는 표. 화면이 좁으면 표만 옆으로 밀어서 본다. */
function DataTable({ label, columns, children, empty }: DataTableProps) {
  return (
    <div className={styles.scroller}>
      <table className={styles.table} aria-label={label}>
        <thead>
          <tr>
            {columns.map((column, index) => (
              <th key={index} scope="col" style={{ width: column.width }}>
                {column.label ?? <span className="sr-only">{column.hiddenLabel}</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {children}
          {empty && <tr><td colSpan={columns.length} className={styles.empty}>{empty}</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export default DataTable
