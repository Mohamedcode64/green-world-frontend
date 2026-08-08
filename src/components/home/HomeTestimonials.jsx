import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import { motion } from 'framer-motion'
import 'swiper/css'
import 'swiper/css/navigation'

import { useLanguage } from '../../i18n/LanguageContext'
import { testimonialsContent } from '../../config/home.content'

// Import client images
import client1 from '../../assets/images/Home/client_1.png'
import client2 from '../../assets/images/Home/client_2.png'
import client3 from '../../assets/images/Home/client_3.png'
import client4 from '../../assets/images/Home/client_4.png'
import client5 from '../../assets/images/Home/client_5.png'
import client6 from '../../assets/images/Home/client_6.png'

import clientMale1 from '../../assets/images/About us/Leaders Mr. David L. Zhang.jpg'

const clientImages = {
  client_1: client1,
  client_2: client2,
  client_3: client3,
  client_4: client4,
  client_5: client5,
  client_6: client6,
  client_male_1: clientMale1,
}

const headerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
}
const headerItem = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function StarIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      fill="currentColor"
      className={`h-4 w-4 ${filled ? 'text-amber-400' : 'text-slate-200'}`}
    >
      <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.62L10 0 7.19 6.62 0 7.24l5.46 4.73L3.82 19z" />
    </svg>
  )
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-10 w-10 text-brand-dark/10" aria-hidden="true">
      <path d="M9.5 6.5H5.75C4.784 6.5 4 7.284 4 8.25V12c0 2.485 2.015 4.5 4.5 4.5h.75c.414 0 .75-.336.75-.75v-1.5A.75.75 0 0 0 9.25 13.5H8.5A2.5 2.5 0 0 1 6 11V9.5h3.5a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75Zm10 0h-3.75c-.966 0-1.75.784-1.75 1.75V12c0 2.485 2.015 4.5 4.5 4.5h.75c.414 0 .75-.336.75-.75v-1.5a.75.75 0 0 0-.75-.75H18.5A2.5 2.5 0 0 1 16 11V9.5h3.5a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75Z" />
    </svg>
  )
}

export default function HomeTestimonials() {
  const { language } = useLanguage()
  const content = testimonialsContent[language] || testimonialsContent['en']

  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <motion.div variants={headerItem}>
            <span className="inline-flex items-center rounded-full border border-brand-dark/20 bg-brand-dark/6 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-dark">
              {content.badge}
            </span>
          </motion.div>
          <motion.h2
            variants={headerItem}
            className="mt-4 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl"
          >
            {content.title}
          </motion.h2>
        </motion.div>

        {/* Swiper */}
        <div className="group relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            navigation={{
              prevEl: '.testimonials-home-prev',
              nextEl: '.testimonials-home-next',
            }}
            loop
            speed={750}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            spaceBetween={24}
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            className="pb-4"
          >
            {content.items.map((t, idx) => {
              const rating = Math.max(0, Math.min(5, Number(t.rating ?? 0)))
              const clientImg = clientImages[t.clientKey]

              return (
                <SwiperSlide key={idx} className="h-auto">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                    {/* Decorative quote */}
                    <div className="absolute right-5 top-5">
                      <QuoteIcon />
                    </div>

                    {/* Stars */}
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <StarIcon key={i} filled={i < rating} />
                      ))}
                    </div>

                    {/* Text */}
                    <p className="mt-4 flex-1 text-sm italic leading-relaxed text-slate-600">
                      &ldquo;{t.text}&rdquo;
                    </p>

                    {/* Divider */}
                    <div className="mt-6 h-px bg-slate-100" />

                    {/* Author */}
                    <div className="mt-5 flex items-center gap-4">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-light/20">
                        {clientImg ? (
                          <img
                            src={clientImg}
                            alt={t.name}
                            className="h-full w-full object-cover object-center"
                            draggable={false}
                            loading="lazy"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-brand-dark/10 text-brand-dark text-sm font-bold">
                            {t.name?.[0] ?? '?'}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-brand-dark">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.role}</div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>

          {/* Navigation buttons */}
          <button
            type="button"
            aria-label="Previous testimonial"
            className="testimonials-home-prev absolute -left-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-200 transition hover:bg-brand-dark hover:text-white lg:flex"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            className="testimonials-home-next absolute -right-5 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md ring-1 ring-slate-200 transition hover:bg-brand-dark hover:text-white lg:flex"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
