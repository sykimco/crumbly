import styles from './Icon.module.css'

interface IconProps {
  /** assets/icons의 SVG. 색은 글자색을 따라간다. */
  src: string
  size?: number
}

function Icon({ src, size = 18 }: IconProps) {
  const image = `url("${src}")`

  return (
    <span
      className={styles.icon}
      style={{ width: size, height: size, maskImage: image, WebkitMaskImage: image }}
      aria-hidden="true"
    />
  )
}

export default Icon
