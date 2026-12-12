import { motion } from 'framer-motion'
import { revealUp, revealViewport, staggerChildren } from '../../animations/variants.js'
import { franchiseBenefits } from '../../data/franchiseBenefits.js'
import ArrowLink from '../common/ArrowLink.jsx'
import Eyebrow from '../common/Eyebrow.jsx'
import BenefitItem from './BenefitItem.jsx'

function FranchiseSection() {
  return (
    <motion.section
      className="franchise section-pad"
      id="franchise"
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div className="franchise-inner page-width" variants={staggerChildren}>
        <motion.div className="franchise-heading" variants={revealUp}>
          <Eyebrow>GROW TOGETHER</Eyebrow>
          <h2>
            좋은 마음이 머무는 곳,
            <br />
            <em>온결의 다음 장면</em>을 함께 만들어요.
          </h2>
          <p>
            카페 창업이 처음이어도 괜찮습니다. 온결이 쌓아온 경험을 나누고,
            당신의 시작에 꼭 필요한 과정을 함께 고민하겠습니다.
          </p>
          <ArrowLink
            className="button button-light"
            href="mailto:hello@ongyeol.cafe?subject=%EC%98%A8%EA%B2%B0%EC%BB%A4%ED%94%BC%20%EA%B0%80%EB%A7%B9%20%EB%AC%B8%EC%9D%98"
          >
            가맹 문의하기
          </ArrowLink>
        </motion.div>
        <motion.div className="benefit-list" variants={staggerChildren}>
          {franchiseBenefits.map((benefit) => (
            <BenefitItem key={benefit.number} benefit={benefit} />
          ))}
          <motion.p className="franchise-note" variants={revealUp}>
            가맹 조건과 상세 내용은 상담을 통해 안내해 드립니다.
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default FranchiseSection
