import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(max-width: 640px)')
    const update = () => setIsMobile(Boolean(mq.matches))
    update()

    if (mq.addEventListener) {
      mq.addEventListener('change', update)
      return () => mq.removeEventListener('change', update)
    }

    mq.addListener(update)
    return () => mq.removeListener(update)
  }, [])

  return isMobile
}

function LeafShape({ className, style, opacity = 0.22 }) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="gwLeafGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(160, 210, 126, 0.95)" />
          <stop offset="1" stopColor="rgba(31, 98, 64, 0.95)" />
        </linearGradient>
        <filter id="gwLeafBlur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.55" />
        </filter>
      </defs>
      <path
        d="M82 18c-18 2-37 18-45 36-10 22-8 44-8 44s22 2 44-8c18-8 34-27 36-45 2-16-5-29-27-27Z"
        fill="url(#gwLeafGrad)"
        opacity={opacity}
        filter="url(#gwLeafBlur)"
      />
      <path
        d="M36 92c18-10 33-25 47-43"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity={opacity}
      />
    </svg>
  )
}

function FloatingLeaf({
  className,
  style,
  duration = 10,
  delay = 0,
  amplitude = 18,
  rotate = 5,
  opacity = 0.22,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <LeafShape className={className} style={style} opacity={opacity} />
  }

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{ ...style, willChange: 'transform' }}
      initial={{ y: 0, rotate: 0, opacity: 0 }}
      animate={{
        y: [0, -amplitude, 0],
        rotate: [-rotate, rotate * 0.75, -rotate],
        opacity: [0, opacity, opacity * 0.85],
      }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <LeafShape className="h-full w-full" opacity={opacity} />
    </motion.div>
  )
}

export default function FloatingLeafDecor({ variant = 'footer' }) {
  const reduceMotion = useReducedMotion()
  const isMobile = useIsMobile()

  const isLight = variant === 'home'
  const disabled = reduceMotion

  const count = isMobile ? (isLight ? 1 : 2) : isLight ? 2 : 4

  if (disabled) {
    return null
  }

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {count >= 1 ? (
        <FloatingLeaf
          duration={isLight ? 12 : 10}
          delay={0.2}
          amplitude={isLight ? 12 : 16}
          rotate={isLight ? 3 : 5}
          opacity={isLight ? 0.12 : 0.2}
          className="absolute -left-10 top-8 h-28 w-28"
          style={{ transform: 'rotate(16deg)' }}
        />
      ) : null}

      {count >= 2 ? (
        <FloatingLeaf
          duration={isLight ? 14 : 12}
          delay={0.9}
          amplitude={isLight ? 10 : 18}
          rotate={isLight ? 3.5 : 6}
          opacity={isLight ? 0.1 : 0.16}
          className="absolute right-6 top-10 h-20 w-20"
          style={{ transform: 'rotate(-12deg)' }}
        />
      ) : null}

      {count >= 3 ? (
        <FloatingLeaf
          duration={14}
          delay={0.5}
          amplitude={20}
          rotate={6.5}
          opacity={0.12}
          className="absolute left-1/2 top-16 h-24 w-24 -translate-x-1/2"
          style={{ transform: 'rotate(6deg)' }}
        />
      ) : null}

      {count >= 4 ? (
        <FloatingLeaf
          duration={16}
          delay={1.4}
          amplitude={22}
          rotate={7}
          opacity={0.1}
          className="absolute -right-10 top-24 h-32 w-32"
          style={{ transform: 'rotate(-18deg)' }}
        />
      ) : null}
    </div>
  )
}
