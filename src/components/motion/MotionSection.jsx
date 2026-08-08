import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export default function MotionSection({
  as: Comp = 'div',
  children,
  className,
  delay = 0,
  amount = 0.2,
  once = true,
  y = 30,
  duration = 0.75,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <Comp className={className}>{children}</Comp>
  }

  return (
    <motion.div
      as={Comp}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      viewport={{ once, amount }}
    >
      {children}
    </motion.div>
  )
}
