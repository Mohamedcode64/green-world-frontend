import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function MotionCard({ children, className, scale = 1.03, shadow = true }) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      whileHover={{ scale, y: -2 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      style={shadow ? { willChange: 'transform' } : undefined}
    >
      {children}
    </motion.div>
  )
}
