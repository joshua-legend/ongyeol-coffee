import { motion } from 'framer-motion'

function Brand({ className = '', onClick }) {
  return (
    <motion.a
      className={`brand ${className}`.trim()}
      href="#home"
      onClick={onClick}
      aria-label="온결커피 홈"
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 24 }}
    >
      <span className="brand-mark" aria-hidden="true">
        온
      </span>
      <span className="brand-name">
        온결<span>커피</span>
      </span>
    </motion.a>
  )
}

export default Brand
