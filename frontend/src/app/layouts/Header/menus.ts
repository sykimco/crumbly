interface Menu {
  label: string
  to: string
  /** 이 메뉴에 속하는 주소. 메뉴 아래의 선을 정할 때 쓴다. */
  pattern: RegExp
}

export const MENUS: Menu[] = [
  { label: '코스 찾기', to: '/', pattern: /^\/$|^\/course(?!\/(my(\/|$)|create$))(\/|$)/ },
  { label: '빵집 찾기', to: '/bakery-explore', pattern: /^\/bakery-/ },
  { label: '커뮤니티', to: '/community', pattern: /^\/community(\/|$)|^\/user\/\d+\/feed\// },
]
