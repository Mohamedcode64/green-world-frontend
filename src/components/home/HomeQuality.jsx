import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { qualityContent } from '../../config/home.content'

import qualityImg from '../../assets/images/Home/quality_certifications_building.png'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const fadeRight = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function DotIcon() {
  return (
    <svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">
      <circle cx="4" cy="4" r="4" />
    </svg>
  )
}

export default function HomeQuality() {
  const { language } = useLanguage()
  const content = qualityContent[language] || qualityContent['en']
  const isRTL = language === 'ar'

  return (
    <section className="relative overflow-hidden bg-brand-dark py-24 text-white lg:py-32">
      {/* Decorative background pattern */}
      <div className="pointer-events-none absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        <div className={`flex flex-col items-center gap-14 lg:flex-row lg:gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>

          {/* IMAGE */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-[45%]"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10">
              <img
                src={qualityImg}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                draggable={false}
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-brand-dark/20" />
            </div>
          </motion.div>

          {/* TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-[55%]"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center rounded-full border border-brand-light/40 bg-brand-light/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-light">
                {content.badge}
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {content.title}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-5 text-base leading-relaxed text-white/75 lg:text-lg"
            >
              {content.description}
            </motion.p>

            <motion.ul variants={container} className="mt-9 space-y-4">
              {content.points.map((point, i) => (
                <motion.li
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-3 text-sm text-white/85"
                >
                  <span className="mt-1.5 flex shrink-0 text-brand-light">
                    <DotIcon />
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Quality indicators row */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              {[
                { label: language === 'ar' ? 'جودة ISO' : 'ISO Quality', value: language === 'ar' ? 'معتمد' : 'Certified' },
                { label: language === 'ar' ? 'خبرة' : 'Experience', value: '30+' },
                { label: language === 'ar' ? 'رضا العملاء' : 'Client Satisfaction', value: '99%' },
              ].map((badge, i) => (
                <div key={i} className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm">
                  <div className="text-lg font-bold text-brand-light">{badge.value}</div>
                  <div className="text-xs text-white/60">{badge.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
