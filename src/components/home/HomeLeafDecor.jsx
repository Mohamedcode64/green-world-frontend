import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function Leaf({ className, style, delay = 0 }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className} style={style} aria-hidden="true" />
  }

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={style}
      initial={{ y: 0, rotate: 0, opacity: 0 }}
      animate={{ y: [0, -18, 0], rotate: [-2, 3, -2], opacity: [0, 0.22, 0.18] }}
      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

export default function HomeLeafDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <Leaf
        delay={0.2}
        className="absolute left-6 top-20 h-12 w-12 rounded-[18px] bg-brand-light/10 blur-[0.2px]"
        style={{ transform: 'rotate(18deg)' }}
      />
      <Leaf
        delay={1.1}
        className="absolute right-10 top-28 h-10 w-10 rounded-[16px] bg-brand-dark/10 blur-[0.2px]"
        style={{ transform: 'rotate(-14deg)' }}
      />
      <Leaf
        delay={0.7}
        className="absolute left-1/2 top-44 h-14 w-14 -translate-x-1/2 rounded-[22px] bg-brand-light/8 blur-[0.25px]"
        style={{ transform: 'rotate(8deg)' }}
      />
    </div>
  )
}
