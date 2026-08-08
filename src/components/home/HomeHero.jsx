import React from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { useLanguage } from '../../i18n/LanguageContext'
import { heroSlides } from '../../config/home.content'

import slide1 from '../../assets/images/Home/hero_slide_1.png'
import slide2 from '../../assets/images/Home/hero_slide_2.png'
import slide3 from '../../assets/images/Home/hero_slide_3.png'
import slide4 from '../../assets/images/Home/hero_slide_4.png'

const heroImages = [slide1, slide2, slide3, slide4]

const textContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const textItem = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function HeroSlide({ slide, image, index }) {
  return (
    <div className="relative flex min-h-[80vh] items-center overflow-hidden sm:min-h-[90vh]">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover object-center"
          draggable={false}
          loading={index === 0 ? 'eager' : 'lazy'}
        />
        {/* Gradient overlay — stronger at left for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      {/* Text Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 md:px-12">
        <motion.div
          key={index}
          variants={textContainer}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.div variants={textItem}>
            <span className="inline-flex items-center rounded-full border border-brand-light/40 bg-brand-light/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-light backdrop-blur-sm">
              {slide.badge}
            </span>
          </motion.div>

          <motion.h1
            variants={textItem}
            className="mt-5 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            {slide.title}
          </motion.h1>

          <motion.p
            variants={textItem}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {slide.subtitle}
          </motion.p>

          <motion.div variants={textItem} className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to={slide.cta.to}
              className="inline-flex items-center gap-2 rounded-full bg-brand-light px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-light/30 transition-all duration-300 hover:bg-brand-dark hover:shadow-brand-dark/30"
            >
              {slide.cta.label}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default function HomeHero() {
  const { language } = useLanguage()
  const slides = heroSlides[language] || heroSlides['en']

  return (
    <section className="relative w-full">
      <Swiper
        className="gw-swiper hero-swiper"
        modules={[Autoplay, Pagination, Navigation]}
        slidesPerView={1}
        loop
        speed={1000}
        autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        navigation={{
          nextEl: '.hero-next',
          prevEl: '.hero-prev',
        }}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <HeroSlide slide={slide} image={heroImages[idx]} index={idx} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Arrow Navigation */}
      <button
        type="button"
        aria-label="Previous slide"
        className="hero-prev absolute left-5 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 p-3 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/30 md:flex"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next slide"
        className="hero-next absolute right-5 top-1/2 z-20 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/15 p-3 text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/30 md:flex"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </section>
  )
}
