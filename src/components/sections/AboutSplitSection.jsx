import React from 'react'
import { motion } from 'framer-motion'

import about1 from '../../assets/images/about1.jpg'
import about2 from '../../assets/images/about2.jpg'

const imageMap = {
  about1,
  about2,
}

const container = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function AboutSplitSection({ data }) {
  const top = data?.topBlock
  const bottom = data?.bottomBlock

  return (
    <section className="bg-white py-28">
      <div className="container mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
          variants={container}
        >
          <div className="grid items-center gap-16 md:grid-cols-2">
            <motion.div variants={item}>
              <div className="inline-flex items-center rounded-full border border-brand-dark/15 bg-brand-dark/5 px-5 py-2 text-xs font-medium tracking-wide text-brand-dark">
                {top.badge}
              </div>

              <h2 className="mt-6 text-4xl font-bold tracking-tight text-brand-dark md:text-5xl">
                {top.title}
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                {top.description}
              </p>

              <ul className="mt-8 space-y-4">
                {top.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-dark/10 text-brand-dark">
                      <CheckIcon />
                    </span>
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <button
                  type="button"
                  className="inline-flex items-center rounded-full bg-brand-dark px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-dark/20 transition-all duration-300 hover:bg-brand-light"
                >
                  {top.buttonText}
                </button>
              </div>
            </motion.div>

            <motion.div variants={item}>
              <div className="overflow-hidden rounded-3xl shadow-lg">
                <img
                  src={imageMap[top.image]}
                  alt=""
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </motion.div>
          </div>

          <div className="mt-24 grid items-center gap-16 md:grid-cols-2">
            <motion.div variants={item} className="order-2 md:order-1">
              <div className="overflow-hidden rounded-3xl shadow-lg">
                <img
                  src={imageMap[bottom.image]}
                  alt=""
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </motion.div>

            <motion.div variants={item} className="order-1 md:order-2">
              <div className="inline-flex items-center rounded-full border border-brand-dark/15 bg-brand-dark/5 px-5 py-2 text-xs font-medium tracking-wide text-brand-dark">
                {bottom.badge}
              </div>

              <h3 className="mt-6 text-4xl font-bold tracking-tight text-brand-dark md:text-5xl">
                {bottom.title}
              </h3>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
                {bottom.description}
              </p>

              <div className="mt-10 space-y-6">
                {bottom.skills.map((sk) => (
                  <motion.div
                    key={sk.label}
                    variants={item}
                    className="w-full"
                  >
                    <div className="flex items-center justify-between text-sm font-medium text-slate-700">
                      <span>{sk.label}</span>
                      <span className="text-brand-dark">{sk.value}%</span>
                    </div>

                    <div className="mt-3 h-2 w-full rounded-full bg-gray-200">
                      <motion.div
                        className="h-2 rounded-full bg-brand-dark"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${sk.value}%` }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
