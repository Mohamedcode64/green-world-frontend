import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function PageHero({ title, backgroundImage, breadcrumbs = [], children }) {
  const crumbs = Array.isArray(breadcrumbs) ? breadcrumbs : []

  return (
    <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined }}
      />
      <div className="absolute inset-0 bg-brand-dark/50" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 py-16 text-center">
        <motion.div variants={fadeUp} initial="hidden" animate="show">
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>

          {crumbs.length ? (
            <nav className="mt-3 text-sm text-white/80" aria-label="Breadcrumb">
              {crumbs.map((c, idx) => {
                const isLast = idx === crumbs.length - 1
                const label = c?.label
                const to = c?.to

                if (!label) return null

                return (
                  <React.Fragment key={`${label}-${idx}`}>
                    {idx > 0 ? <span className="mx-2">/</span> : null}

                    {to && !isLast ? (
                      <Link to={to} className="transition hover:text-white">
                        {label}
                      </Link>
                    ) : (
                      <span className={isLast ? 'font-semibold text-brand-light' : ''}>{label}</span>
                    )}
                  </React.Fragment>
                )
              })}
            </nav>
          ) : null}
          {children}
        </motion.div>
      </div>
    </section>
  )
}
