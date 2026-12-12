import { motion } from 'framer-motion'
import { revealUp } from '../../animations/variants.js'

function BenefitItem({ benefit }) {
  return (
    <motion.article
      className="benefit"
      variants={revealUp}
      whileHover={{ x: 6 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
    >
      <span className="benefit-number">{benefit.number}</span>
      <div>
        <h3>{benefit.title}</h3>
        <p>{benefit.text}</p>
      </div>
      <span className="benefit-arrow" aria-hidden="true">
        ↗
      </span>
    </motion.article>
  )
}

export default BenefitItem
