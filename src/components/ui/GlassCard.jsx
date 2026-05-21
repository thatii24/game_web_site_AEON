import { motion } from 'framer-motion'

function GlassCard({ children, className = '' }) {
  return (
    <motion.article
      className={`glass-panel rounded-xl p-5 shadow-card ${className}`}
      whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
      transition={{ duration: 0.25 }}
    >
      {children}
    </motion.article>
  )
}

export default GlassCard
