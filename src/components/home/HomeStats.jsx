import React from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { statsContent } from '../../config/home.content'

// Inline SVG icons for stat cards
function GlobeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" stroke="currentColor" strokeWidth="1.75" />
      <path d="M2 12h20M12 2c3 3.4 4.7 7 4.7 10S15 18.6 12 22c-3-3.4-4.7-7-4.7-10S9 5.4 12 2Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  )
}
function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2l8 4v7c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function AwardIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="9" r="7" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  )
}
function LeafIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 4c-7.5.8-13.2 6.5-14 14 6.8-.3 12.5-5.2 14-14Z" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 18c3.5-1.4 7.2-4.1 9.6-7.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function UsersIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}
function HeartIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    </svg>
  )
}

const iconComponents = {
  globe: GlobeIcon,
  shield: ShieldIcon,
  award: AwardIcon,
  leaf: LeafIcon,
  users: UsersIcon,
  heart: HeartIcon,
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}
const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const headerVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function HomeStats() {
  const { language } = useLanguage()
  const content = statsContent[language] || statsContent['en']

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Header */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <motion.div variants={headerVariant}>
            <span className="inline-flex items-center rounded-full border border-brand-dark/20 bg-brand-dark/6 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-dark">
              {content.badge}
            </span>
          </motion.div>
          <motion.h2
            variants={headerVariant}
            className="mt-4 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl"
          >
            {content.title}
          </motion.h2>
          <motion.p variants={headerVariant} className="mx-auto mt-4 max-w-xl text-sm text-slate-500 sm:text-base">
            {content.description}
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {content.items.map((item, i) => {
            const Icon = iconComponents[item.icon] || LeafIcon
            return (
              <motion.div
                key={i}
                variants={cardVariant}
                className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-light/30 hover:shadow-lg"
              >
                {/* Top accent */}
                <div className="absolute left-0 right-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-light to-brand-dark transition-transform duration-500 group-hover:scale-x-100" />

                <div className="flex items-start gap-5">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-dark/8 text-brand-dark transition-colors duration-300 group-hover:bg-brand-light group-hover:text-white">
                    <Icon />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-brand-dark">{item.stat}</div>
                    <div className="text-sm font-semibold text-slate-700">{item.label}</div>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-500">{item.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
