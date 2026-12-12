import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { A11y, Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { revealUp, staggerChildren } from '../../animations/variants.js'
import { heroSlides } from '../../data/heroSlides.js'
import ArrowLink from '../common/ArrowLink.jsx'

const autoplayOptions = {
  delay: 5000,
  disableOnInteraction: false,
  pauseOnMouseEnter: true,
}

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [swiperInstance, setSwiperInstance] = useState(null)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setPrefersReducedMotion(event.matches)

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!swiperInstance?.autoplay) return

    if (prefersReducedMotion) {
      swiperInstance.autoplay.stop()
    } else {
      swiperInstance.autoplay.start()
    }
  }, [prefersReducedMotion, swiperInstance])

  return (
    <section className="hero" id="home" aria-label="온결커피 메인 소개">
      <Swiper
        className="hero-swiper"
        modules={[A11y, Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop
        speed={prefersReducedMotion ? 0 : 850}
        autoplay={prefersReducedMotion ? false : autoplayOptions}
        navigation
        pagination={{ clickable: true }}
        onSwiper={setSwiperInstance}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        a11y={{
          prevSlideMessage: '이전 화면',
          nextSlideMessage: '다음 화면',
          paginationBulletMessage: '{{index}}번째 화면으로 이동',
        }}
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <article className="hero-slide">
              <motion.img
                className="hero-slide-image"
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'auto'}
                initial={prefersReducedMotion ? false : { scale: 1.08 }}
                animate={{
                  scale: prefersReducedMotion || activeIndex === index ? 1 : 1.06,
                }}
                transition={{ duration: 7, ease: 'linear' }}
              />
              <div className="hero-slide-content page-width">
                <motion.div
                  className="hero-slide-copy"
                  variants={staggerChildren}
                  initial={prefersReducedMotion ? false : 'hidden'}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : activeIndex === index
                        ? 'visible'
                        : 'hidden'
                  }
                >
                  <motion.p className="eyebrow" variants={revealUp}>
                    <span aria-hidden="true" />
                    {slide.eyebrow}
                  </motion.p>
                  <motion.h1 className="hero-slide-title" variants={revealUp}>
                    {slide.titleBefore}
                    <br />
                    <em>{slide.titleAccent}</em>{slide.titleAfter}
                  </motion.h1>
                  <motion.p className="hero-slide-description" variants={revealUp}>
                    {slide.description}
                  </motion.p>
                  <motion.div className="hero-actions" variants={revealUp}>
                    <ArrowLink className="button button-light" href="#menu" arrow="↓">
                      메뉴 둘러보기
                    </ArrowLink>
                    <ArrowLink className="hero-franchise-link" href="#franchise">
                      가맹 안내
                    </ArrowLink>
                  </motion.div>
                </motion.div>
              </div>
            </article>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="hero-bottom page-width">
        <span>COFFEE MADE WITH CARE</span>
        <ArrowLink href="#story" arrow="↓" ariaLabel="브랜드 이야기로 이동">
          SCROLL TO DISCOVER
        </ArrowLink>
      </div>
    </section>
  )
}

export default HeroSection
