const KEY = 'crumbly:return-path'

/** Google에 다녀오면 화면이 새로 열리므로, 보던 주소를 탭에 잠깐 기억해 둔다. */
export function rememberReturnPath(path: string) {
  sessionStorage.setItem(KEY, path)
}

export function readReturnPath() {
  const path = sessionStorage.getItem(KEY)
  return path?.startsWith('/') && !path.startsWith('//') ? path : '/'
}
