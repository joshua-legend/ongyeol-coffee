import { motion } from 'framer-motion'
import ArrowLink from '../common/ArrowLink.jsx'
import Brand from '../common/Brand.jsx'

function SiteFooter() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
    >
      <div className="footer-inner page-width">
        <Brand className="footer-brand" />
        <p>따뜻하게, 한결같이. 오늘도 온결커피.</p>
        <div className="footer-bottom">
          <span>© 2026 ON GYEOL COFFEE. BRAND CONCEPT PAGE.</span>
          <ArrowLink href="#home" arrow="↑">
            맨 위로
          </ArrowLink>
        </div>
      </div>
    </motion.footer>
  )
}

export default SiteFooter
