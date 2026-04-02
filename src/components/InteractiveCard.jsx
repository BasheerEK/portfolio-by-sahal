import { useRef } from 'react'

export function InteractiveCard({
  as: Tag = 'div',
  className = '',
  children,
  style,
  ...props
}) {
  const reducedMotionRef = useRef(null)

  const prefersReducedMotion = () => {
    if (reducedMotionRef.current === null && typeof window !== 'undefined') {
      reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return reducedMotionRef.current
  }

  const handleMouseMove = (e) => {
    if (prefersReducedMotion()) return

    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const rotateY = (x - 0.5) * 10
    const rotateX = (0.5 - y) * 10

    el.style.setProperty('--card-rotate-x', `${rotateX}deg`)
    el.style.setProperty('--card-rotate-y', `${rotateY}deg`)
    el.style.setProperty('--card-lift', '-8px')
    el.style.setProperty('--card-scale', '1.012')
    el.style.setProperty('--card-glow-opacity', '1')
    el.style.setProperty('--card-pointer-x', `${x * 100}%`)
    el.style.setProperty('--card-pointer-y', `${y * 100}%`)
  }

  const handleMouseLeave = (e) => {
    const el = e.currentTarget
    el.style.setProperty('--card-rotate-x', '0deg')
    el.style.setProperty('--card-rotate-y', '0deg')
    el.style.setProperty('--card-lift', '0px')
    el.style.setProperty('--card-scale', '1')
    el.style.setProperty('--card-glow-opacity', '0')
    el.style.setProperty('--card-pointer-x', '50%')
    el.style.setProperty('--card-pointer-y', '50%')
  }

  return (
    <Tag
      className={`interactive-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      {...props}
    >
      {children}
    </Tag>
  )
}
