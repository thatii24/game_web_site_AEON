import { motion } from 'framer-motion'

function GlowButton({ children, variant = 'primary', className = '', ...rest }) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-md px-6 py-2.5 font-display text-xs uppercase tracking-[0.24em] transition-colors'
  const variantClasses =
    variant === 'outline'
      ? 'border border-cyan-200/50 bg-slate-950/30 text-cyan-100 hover:bg-cyan-400/15'
      : 'bg-gradient-to-r from-cyan-400 to-cyan-200 text-slate-950 shadow-glow hover:brightness-110'

  return (
    <motion.button
      type="button"
      className={`${baseClasses} ${variantClasses} ${className}`}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      {...rest}
    >
      {children}
    </motion.button>
  )
}

export default GlowButton
