import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { ctaContent } from '../../config/home.content'

import ctaBg from '../../assets/images/Home/cta_background.png'

export default function HomeCTA() {
  const { language } = useLanguage()
  const content = ctaContent[language] || ctaContent['en']

  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${ctaBg})` }}
      >
        {/* Strong overlay for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-dark/90 via-brand-dark/85 to-brand-accent/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-center lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="inline-flex items-center rounded-full border border-brand-light/40 bg-brand-light/15 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-light">
            {content.badge}
          </span>

          <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            {content.title}
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {content.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={content.cta1.to}
              className="inline-flex items-center gap-2 rounded-full bg-brand-light px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-light/30 transition-all duration-300 hover:bg-white hover:text-brand-dark"
            >
              {content.cta1.label}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              to={content.cta2.to}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/80 hover:bg-white/20"
            >
              {content.cta2.label}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
