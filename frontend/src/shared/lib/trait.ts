export interface TraitGroup {
  label: string
  traits: string[]
  /** 재료·식이처럼 잘못 믿으면 안 되는 묶음에는 화면마다 다른 안내를 붙인다. */
  needsNote?: boolean
}

/** 사람의 취향을 나타내는 태그 */
export const TASTE_GROUPS: TraitGroup[] = [
  { label: '맛·풍미', traits: ['담백한', '달콤한', '짭짤고소', '상큼한'] },
  { label: '식감', traits: ['겉바속촉', '쫄깃한', '폭신부드러운', '바삭한'] },
  { label: '재료·식이', traits: ['천연발효종', '통밀·호밀', '쌀빵', '비건', '글루텐프리'], needsNote: true },
]

/** 빵을 설명하는 태그. 보관법은 취향이 아니라 빵의 특징이라 여기에만 있다. */
export const REVIEW_GROUPS: TraitGroup[] = [
  ...TASTE_GROUPS,
  { label: '상황·보관', traits: ['샌드위치용', '선물추천', '냉장보관', '에어프라이어추천'] },
]

export const MAX_TRAITS = 5
