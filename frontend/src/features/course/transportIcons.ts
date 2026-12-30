import busIcon from '../../assets/icons/bus.svg'
import carIcon from '../../assets/icons/car.svg'
import walkIcon from '../../assets/icons/walk.svg'
import type { Transport } from './types'

export const TRANSPORT_ICONS: Record<Transport, string> = { WALK: walkIcon, TRANSIT: busIcon, CAR: carIcon }
