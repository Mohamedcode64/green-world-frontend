import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

import blogHeroConfig from '../../config/blogHero.config.js'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function BlogHero({ title, subtitle }) {
  const { backgroundImage, title: defaultTitle, subtitle: defaultSubtitle } = blogHeroConfig

  const heroTitle = typeof title === 'string' && title.trim() ? title : defaultTitle
  const heroSubtitle =
    typeof subtitle === 'string' && subtitle.trim() ? subtitle : defaultSubtitle

  return (
    <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined }}
      />
      <div className="absolute inset-0 bg-brand-dark/50" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{heroTitle}</h1>
          <div className="mt-3 text-sm text-white/80">
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="transition hover:text-white">
              Blog
            </Link>
          </div>

          {heroSubtitle ? <div className="mt-2 text-sm text-white/70">{heroSubtitle}</div> : null}
        </motion.div>
      </div>
    </section>
  )
}
