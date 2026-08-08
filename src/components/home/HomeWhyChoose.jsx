import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { whyChooseContent } from '../../config/home.content'

import whyImg from '../../assets/images/Home/why_choose_greenworld.png'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.05 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
}

function CheckCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
      <path d="M7 12.5l3.5 3.5 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function HomeWhyChoose() {
  const { language } = useLanguage()
  const content = whyChooseContent[language] || whyChooseContent['en']
  const isRTL = language === 'ar'

  return (
    <section className="bg-gradient-to-br from-brand-dark/5 via-white to-brand-light/5 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className={`flex flex-col items-center gap-14 lg:flex-row lg:gap-16 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>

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

            <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-slate-600">
              {content.description}
            </motion.p>

            <motion.div variants={container} className="mt-9 space-y-5">
              {content.reasons.map((reason, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-start gap-4 rounded-2xl border border-white bg-white p-5 shadow-sm transition-all duration-250 hover:border-brand-light/30 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-light/12 text-brand-light">
                    <CheckCircleIcon />
                  </div>
                  <div>
                    <div className="font-semibold text-brand-dark">{reason.title}</div>
                    <div className="mt-1 text-sm leading-relaxed text-slate-500">{reason.description}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={whyImg}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                draggable={false}
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10" />

              {/* Floating trust badge */}
              <div className="absolute bottom-6 right-6 rounded-2xl bg-white/90 px-5 py-4 shadow-xl backdrop-blur-sm">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-light text-white">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M12 2l8 4v7c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-brand-dark">{language === 'ar' ? 'معتمد دولياً' : 'Internationally Certified'}</div>
                    <div className="text-[10px] text-slate-500">{language === 'ar' ? 'جودة مضمونة' : 'Quality Guaranteed'}</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
