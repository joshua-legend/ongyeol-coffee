import { motion } from 'framer-motion'

function ArrowLink({
  href,
  children,
  className = 'text-link',
  arrow = '↗',
  onClick,
  ariaLabel,
}) {
  return (
    <motion.a
      className={className}
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    >
      {children} <span aria-hidden="true">{arrow}</span>
    </motion.a>
  )
}

export default ArrowLink
