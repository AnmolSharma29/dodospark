import { motion } from 'framer-motion'

/**
 * Fade + rise reveal that triggers once when scrolled into view.
 * Usage: <Reveal delay={0.1}><h2>…</h2></Reveal>
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  as = 'div',
  className,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
