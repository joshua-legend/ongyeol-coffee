import { motion } from 'framer-motion'
import { revealUp, revealViewport, staggerChildren } from '../../animations/variants.js'
import { menuItems } from '../../data/menuItems.js'
import Eyebrow from '../common/Eyebrow.jsx'
import MenuCard from './MenuCard.jsx'

function MenuSection() {
  return (
    <motion.section
      className="menu-section section-pad"
      id="menu"
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <div className="page-width">
        <motion.div className="section-heading" variants={revealUp}>
          <div>
            <Eyebrow>MADE FOR YOUR MOMENT</Eyebrow>
            <h2>
              오늘은 어떤 <em>커피</em>가 좋으세요?
            </h2>
          </div>
          <p>매일 마셔도 편안한 맛, 온결의 시그니처 메뉴를 만나보세요.</p>
        </motion.div>
        <motion.div className="menu-grid" variants={staggerChildren}>
          {menuItems.map((item, index) => (
            <MenuCard key={item.name} item={item} index={index} />
          ))}
        </motion.div>
        <motion.p className="menu-disclaimer" variants={revealUp}>
          * 매장별 메뉴와 가격은 다를 수 있습니다.
        </motion.p>
      </div>
    </motion.section>
  )
}

export default MenuSection
