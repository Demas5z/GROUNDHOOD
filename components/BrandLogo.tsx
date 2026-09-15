/* eslint-disable @next/next/no-img-element */
// Logo GROUNDHOOD (public/PLAIN_LOGOS.png, 283x36)

type BrandLogoProps = {
  height?: number | string
  priority?: boolean
  className?: string
  style?: React.CSSProperties
}

export default function BrandLogo({ height = 24, priority = false, className, style }: BrandLogoProps) {
  const h = typeof height === 'number' ? `${height}px` : height
  return (
    <img
      src="/PLAIN_LOGOS.png"
      alt="GROUNDHOOD"
      width={283}
      height={36}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      style={{ height: h, width: 'auto', display: 'block', ...style }}
    />
  )
}
