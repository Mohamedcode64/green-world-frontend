import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { useLanguage } from '../../i18n/LanguageContext'

import slide1 from '../../assets/images/logo.png'
import slide2 from '../../assets/images/logo2.png'
import slide3 from '../../assets/images/logo3.png'
import slide4 from '../../assets/images/logo4.png'

import { heroConfig } from '../../config/siteConfig'

const slides = [slide1, slide2, slide3, slide4]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function Slide({ image }) {
  const { language } = useLanguage()
  const config = heroConfig[language] || heroConfig['en']

  return (
    <section className="relative flex min-h-[70vh] items-center py-16 sm:min-h-[85vh] sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f3f3a] via-[#0a5c55] to-[#128277]" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 md:px-12">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-center md:justify-between">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="w-full text-center md:max-w-2xl md:text-left"
          >
            <motion.h1
              variants={item}
              className="mb-6 text-[28px] font-bold leading-tight tracking-tight text-white sm:text-[36px] lg:text-[48px]"
            >
              {config.title}
            </motion.h1>

            <motion.p
              variants={item}
              className="mb-10 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg lg:text-xl"
            >
              {config.subtitle}
            </motion.p>
          </motion.div>


          <motion.div variants={item} className="w-full md:w-auto">
            <img
              src={image}
              alt=""
              draggable={false}
              className="mx-auto max-h-[350px] w-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105 md:mx-0 md:w-[360px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function HeroSlider() {
  return (
    <section className="w-full">
      <Swiper
        className="gw-swiper"
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop
        speed={900}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
      >
        {slides.map((image, idx) => (
          <SwiperSlide key={idx}>
            <Slide image={image} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
