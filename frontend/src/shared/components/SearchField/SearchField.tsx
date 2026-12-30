import closeIcon from '../../../assets/icons/close.svg'
import searchIcon from '../../../assets/icons/search.svg'
import Icon from '../Icon/Icon'
import IconButton from '../IconButton/IconButton'
import styles from './SearchField.module.css'

interface SearchFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

function SearchField({ label, value, onChange, placeholder }: SearchFieldProps) {
  return (
    <div className={styles.field}>
      <Icon src={searchIcon} size={20} />
      <input
        className={styles.input}
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && <IconButton icon={closeIcon} label="검색어 지우기" onClick={() => onChange('')} />}
    </div>
  )
}

export default SearchField
