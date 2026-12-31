import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import searchIcon from '../../../assets/icons/search.svg'
import IconButton from '../../../shared/components/IconButton/IconButton'
import styles from './HeaderSearch.module.css'

/** 어느 화면에서나 빵집을 찾는 칸. 찾으면 빵집 지도로 간다. */
function HeaderSearch() {
  const navigate = useNavigate()
  const [keyword, setKeyword] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (keyword.trim()) navigate(`/bakery-explore?keyword=${encodeURIComponent(keyword.trim())}`)
  }

  return (
    <form className={styles.search} role="search" onSubmit={handleSubmit}>
      <input
        className={styles.input}
        aria-label="빵집 검색"
        placeholder="빵집이나 지역을 검색해 보세요"
        value={keyword}
        onChange={(event) => setKeyword(event.target.value)}
      />
      <IconButton type="submit" icon={searchIcon} label="검색" />
    </form>
  )
}

export default HeaderSearch
