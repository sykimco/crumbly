import { BREADS, type BreadName } from '../../lib/bread'

interface BreadImageProps {
  bread: BreadName
  /** 도트가 고르게 보이도록 13의 배수를 쓴다. */
  size: number
}

/** 옆에 이름이 함께 나오는 장식 그림이라 alt를 비워 둔다. */
function BreadImage({ bread, size }: BreadImageProps) {
  return <img src={BREADS[bread].image} width={size} height={size} alt="" />
}

export default BreadImage
