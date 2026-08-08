import React from 'react'
import { motion } from 'framer-motion'

import img1 from '../../assets/images/logo.png'
import img2 from '../../assets/images/logo2.png'
import img3 from '../../assets/images/logo3.png'
import img4 from '../../assets/images/logo4.png'

const imageMap = {
  category1: img2,
  category2: img3,
  category3: img4,
  category4: img1,
}

function LeafIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 4c-7.5.8-13.2 6.5-14 14 6.8-.3 12.5-5.2 14-14Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 18c3.5-1.4 7.2-4.1 9.6-7.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SeedIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21c5-3.2 7-7.6 7-12 0-1.7-1.3-3-3-3-4.4 0-8.8 2-12 7 2.7 2.7 5.6 3.8 8 8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function WaterIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2s6 6.2 6 12a6 6 0 1 1-12 0c0-5.8 6-12 6-12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SoilIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 15h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M7 15V9a5 5 0 0 1 10 0v6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M5 21h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2l8 4v7c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SproutIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22V12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M20 6c-5.5 0-8 3-8 6 0-3-2.5-6-8-6 0 6 4 10 8 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ToolsIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 7l3 3-9 9H5v-3l9-9Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 5l3 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M2 12h20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 2c3 3.4 4.7 7 4.7 10S15 18.6 12 22c-3-3.4-4.7-7-4.7-10S9 5.4 12 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const iconMap = {
  leaf: LeafIcon,
  seed: SeedIcon,
  water: WaterIcon,
  soil: SoilIcon,
  shield: ShieldIcon,
  sprout: SproutIcon,
  tools: ToolsIcon,
  globe: GlobeIcon,
}

const container = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.12 },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function CategoriesSection({ data }) {
  return (
    <section className="bg-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={container}
        >
          <motion.div variants={item} className="mb-16 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-dark/15 bg-brand-dark/5 px-4 py-2 text-xs tracking-wide text-brand-dark">
              {data.badge}
            </div>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-brand-dark md:text-4xl">
              {data.title}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-600 md:text-base">
              {data.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {data.items.map((it) => (
              <motion.article
                key={it.title}
                variants={item}
                className="group relative h-80 cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-xl focus-within:-translate-y-2 focus-within:shadow-xl after:absolute after:inset-0 after:rounded-2xl after:border after:border-transparent after:transition after:duration-500 after:[transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:after:border-white/30 group-focus-within:after:border-white/30"
              >
                <button
                  type="button"
                  className="absolute inset-0 z-[1] focus:outline-none"
                  aria-label={it.title}
                />

                <div className="flex h-full flex-col items-center justify-center space-y-4 p-8 text-center">
                  <div className="text-4xl text-brand-light">
                    {(() => {
                      const Icon = iconMap[it.icon] || LeafIcon
                      return <Icon />
                    })()}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-brand-dark">{it.title}</h3>
                  <p className="text-sm text-gray-500">{it.description}</p>
                </div>

                <div className="absolute inset-0 opacity-0 transition duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-within:opacity-100">
                  <img
                    src={imageMap[it.image]}
                    alt={it.title}
                    className="h-full w-full object-cover transition duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-focus-within:scale-110"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/40" />
                </div>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white opacity-0 transition duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-within:opacity-100">
                  <h4 className="text-lg font-semibold">{it.title}</h4>
                  <p className="mt-2 text-sm text-white/85">{it.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
