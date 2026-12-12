import { motion } from 'framer-motion'
import { revealUp } from '../../animations/variants.js'

function MenuCard({ item, index }) {
  const number = String(index + 1).padStart(2, '0')

  return (
    <motion.article
      className="menu-card"
      variants={revealUp}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
    >
      <div className="menu-image-wrap">
        <img src={item.image} alt={item.alt} loading="lazy" />
        <span className="menu-tag">{item.tag}</span>
        <span className="menu-number" aria-hidden="true">
          {number}
        </span>
      </div>
      <div className="menu-card-copy">
        <div>
          <h3>{item.name}</h3>
          <p>{item.detail}</p>
        </div>
        <strong>{item.price}</strong>
      </div>
    </motion.article>
  )
}

export default MenuCard
