import closeIcon from '../../../assets/icons/close.svg'
import searchIcon from '../../../assets/icons/search.svg'
import Icon from '../Icon/Icon'
import IconButton from '../IconButton/IconButton'
import styles from './SearchField.module.css'

interface SearchFieldProps {
  id?: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

function SearchField({ id, label, value, onChange, placeholder }: SearchFieldProps) {
  return (
    <div className={styles.field}>
      <Icon src={searchIcon} />
      <input
        id={id}
        className={styles.input}
        aria-label={label}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && <IconButton icon={closeIcon} iconSize={18} label="검색어 지우기" onClick={() => onChange('')} />}
    </div>
  )
}

export default SearchField
