import { useState } from 'react'
import { useAsync } from '../../shared/hooks/useAsync'
import { useDebounced } from '../../shared/hooks/useDebounced'
import { getContents, type ContentQuery } from './adminApi'
import type { ContentState, ContentType } from './types'

/** 관리자가 글을 찾는 조건과 그 결과. 조건을 바꾸면 첫 쪽부터 다시 본다. */
export function useContentList(allTypes: ContentType[]) {
  const [types, setTypes] = useState(allTypes)
  const [state, setState] = useState<ContentState | ''>('')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(0)
  const query: ContentQuery = { types, state, keyword: useDebounced(keyword.trim()), page }
  const { data, failed, setData } = useAsync((signal) => getContents(query, signal), JSON.stringify(query))

  return {
    query: { types, state, keyword },
    result: data,
    failed,
    setTypes: (next: ContentType[]) => { setTypes(next); setPage(0) },
    setState: (next: ContentState | '') => { setState(next); setPage(0) },
    setKeyword: (next: string) => { setKeyword(next); setPage(0) },
    setPage,
    /** 글을 숨기거나 되돌린 뒤 지금 쪽을 다시 받는다. */
    reload: () => { getContents(query).then(setData, () => {}) },
  }
}
