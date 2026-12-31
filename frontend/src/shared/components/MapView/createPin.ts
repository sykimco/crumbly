import saltBread from '../../../assets/map/salt-bread-pin.svg'
import saltBreadSelected from '../../../assets/map/salt-bread-pin-selected.svg'
import { BREADS, type BreadKind } from '../../lib/bread'
import styles from './MapView.module.css'

interface PinOptions {
  /** 화면 낭독기가 읽을 이름 */
  label: string
  /** 핀의 크기(px) */
  size: number
  selected?: boolean
  /** 핀에 그릴 빵. 없으면 소금빵을 그린다. */
  bread?: BreadKind
  /** 소금빵 대신 적을 숫자. 방문 순서나 묶인 빵집 수 */
  number?: number
  /** 핀 아래에 적을 이름 */
  name?: string
  onClick?: () => void
}

/** 소금빵이나 숫자가 든 동그란 핀. 네이버 지도의 마커는 React 밖에서 그려지므로 DOM 요소를 직접 만든다. */
export function createPin({ label, size, selected = false, bread, number, name, onClick }: PinOptions) {
  const pin = createRoot(label, size, onClick)
  pin.classList.add(styles.pin)
  if (number === undefined && bread) {
    pin.classList.add(styles.bread)
    if (selected) pin.classList.add(styles.selected)
    pin.style.backgroundColor = BREADS[bread].tile
    pin.style.backgroundImage = `url("${BREADS[bread].image}")`
  } else if (number === undefined) {
    pin.style.backgroundImage = `url("${selected ? saltBreadSelected : saltBread}")`
  } else {
    pin.classList.add(styles.numbered)
    pin.append(String(number))
  }

  if (name !== undefined) {
    const element = document.createElement('span')
    element.className = styles.name
    element.textContent = name
    pin.append(element)
  }
  return pin
}

/** 시·도 이름과 빵집 수가 든 큰 동그라미. 전국을 볼 때 쓴다. */
export function createRegionPin({ region, count, size, compact, onClick }: { region: string; count: number; size: number; compact: boolean; onClick: () => void }) {
  const pin = createRoot(`${region} 빵집 ${count}곳, 눌러서 확대`, size, onClick)
  pin.classList.add(styles.pin, styles.numbered, styles.region)
  const name = document.createElement('strong')
  name.textContent = region
  pin.append(name)
  if (compact) pin.classList.add(styles.compact)
  else pin.append(count.toLocaleString())
  return pin
}

function createRoot(label: string, size: number, onClick?: () => void) {
  const root: HTMLElement = document.createElement(onClick ? 'button' : 'span')
  root.setAttribute('aria-label', label)
  root.style.width = `${size}px`
  root.style.height = `${size}px`
  if (!onClick) {
    root.setAttribute('role', 'img')
    return root
  }

  root.setAttribute('type', 'button')
  // 마우스와 터치는 네이버 마커의 click으로 받는다. 여기서는 키보드로 누른 것만 처리한다.
  root.addEventListener('click', (event) => {
    if (event.detail === 0) onClick()
  })
  return root
}
