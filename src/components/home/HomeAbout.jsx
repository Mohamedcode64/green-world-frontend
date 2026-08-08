import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { aboutContent } from '../../config/home.content'

import aboutImg from '../../assets/images/Home/about_company_building.png'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const fadeRight = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function HomeAbout() {
  const { language } = useLanguage()
  const content = aboutContent[language] || aboutContent['en']
  const isRTL = language === 'ar'

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className={`flex flex-col items-center gap-14 lg:flex-row lg:gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>

          {/* IMAGE */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={aboutImg}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                draggable={false}
                loading="lazy"
              />
              {/* Decorative accent */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />

              {/* Floating stat badge */}
              <div className="absolute bottom-6 left-6 rounded-2xl bg-brand-dark/90 px-5 py-4 text-white shadow-xl backdrop-blur-sm">
                <div className="text-2xl font-bold">30+</div>
                <div className="text-xs text-white/75">{isRTL ? 'عاماً من الخبرة' : 'Years of Expertise'}</div>
              </div>
            </div>
          </motion.div>

          {/* TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center rounded-full border border-brand-dark/20 bg-brand-dark/7 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-dark">
                {content.badge}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight tracking-tight text-brand-dark sm:text-4xl lg:text-5xl"
            >
              {content.title}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-relaxed text-slate-600 lg:text-lg"
            >
              {content.description}
            </motion.p>

            <motion.ul variants={container} className="mt-8 space-y-3">
              {content.bullets.map((bullet, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-3 text-sm text-slate-700"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-light text-white">
                    <CheckIcon />
                  </span>
                  <span className="leading-relaxed">{bullet}</span>
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp} className="mt-10">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-dark/20 transition-all duration-300 hover:bg-brand-light"
              >
                {content.cta}
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
