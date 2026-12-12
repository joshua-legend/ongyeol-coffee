import { motion } from 'framer-motion'
import { revealUp, revealViewport, staggerChildren } from '../../animations/variants.js'
import ArrowLink from '../common/ArrowLink.jsx'
import Eyebrow from '../common/Eyebrow.jsx'

function StorySection() {
  return (
    <motion.section
      className="story section-pad"
      id="story"
      variants={staggerChildren}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      <motion.div className="story-inner page-width" variants={staggerChildren}>
        <motion.div className="story-photo-wrap" variants={revealUp}>
          <img
            className="story-photo"
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1100&q=85"
            alt="나무 테이블과 커피가 놓인 아늑한 카페"
            loading="lazy"
          />
          <motion.div
            className="story-photo-label"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={revealViewport}
            transition={{ delay: 0.45, duration: 0.5 }}
          >
            <span>온결의 약속</span>
            <strong>따뜻하게, 한결같이</strong>
          </motion.div>
        </motion.div>
        <motion.div className="story-copy" variants={staggerChildren}>
          <Eyebrow>A LITTLE MORE WARMTH</Eyebrow>
          <motion.h2 variants={revealUp}>
            좋은 커피 너머,
            <br />
            <em>좋은 하루</em>를 생각합니다.
          </motion.h2>
          <motion.p variants={revealUp}>
            온결은 ‘따뜻한 마음이 한결같이 이어진다’는 뜻을 담은 이름입니다.
            매일 마주하는 한 잔이 누군가의 하루를 조금 더 포근하게 만들 수
            있도록, 재료를 고르는 순간부터 손님을 맞이하는 순간까지 마음을
            다합니다.
          </motion.p>
          <ArrowLink href="#franchise">온결의 이야기 더 보기</ArrowLink>
          <motion.div className="story-values" variants={staggerChildren}>
            <motion.div variants={revealUp}>
              <strong>좋은 재료</strong>
              <span>꼼꼼하게 고르고</span>
            </motion.div>
            <motion.div variants={revealUp}>
              <strong>정성스러운 한 잔</strong>
              <span>매일 같은 마음으로</span>
            </motion.div>
            <motion.div variants={revealUp}>
              <strong>다정한 공간</strong>
              <span>편안하게 머물도록</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default StorySection
