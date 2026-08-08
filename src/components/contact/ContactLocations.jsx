import React from 'react'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function LocationIcon({ type }) {
  if (type === 'address') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5Z" />
      </svg>
    )
  }

  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M6.6 2.8c.5-.5 1.2-.7 1.9-.4l2.4 1c.8.3 1.2 1.1 1 1.9l-.7 2.5c-.2.7 0 1.4.5 1.9l2.8 2.8c.5.5 1.2.7 1.9.5l2.5-.7c.8-.2 1.6.2 1.9 1l1 2.4c.3.7.1 1.4-.4 1.9l-1.3 1.3c-1 1-2.5 1.4-3.9 1C12.2 20.4 3.6 11.8 2.3 6c-.4-1.4 0-2.9 1-3.9L4.6 0.8Z" />
      </svg>
    )
  }

  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Zm0 4 8 5 8-5V6l-8 5-8-5v2Z" />
      </svg>
    )
  }

  return null
}

export default function ContactLocations({ data }) {
  const [showAll, setShowAll] = React.useState(false)
  const items = Array.isArray(data?.items) ? data.items : []

  const featuredItems = items.slice(0, 3)
  const displayedItems = showAll ? items : featuredItems

  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-6">
        {data?.title ? (
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl"
          >
            {data.title}
          </motion.h2>
        ) : null}

        <motion.div
          key={showAll ? 'all' : 'featured'}
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-8 md:grid-cols-3"
        >
          {displayedItems.map((loc, idx) => (
            <motion.div
              key={`${loc.country || 'location'}-${idx}`}
              variants={fadeUp}
              className="overflow-hidden rounded-xl bg-white shadow-md ring-1 ring-slate-200 transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg"
            >
              <div className="aspect-[16/10] w-full bg-slate-100">
                <img
                  src={loc.image}
                  alt=""
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
              </div>

              <div className="p-6">
                <div className="text-xl font-semibold text-brand-dark">{loc.country}</div>

                <div className="mt-5 space-y-3 text-sm text-slate-600">
                  <div className="flex gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <LocationIcon type="address" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        {loc.addressLabel}
                      </div>
                      <div className="mt-1">{loc.address}</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <LocationIcon type="phone" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        {loc.phoneLabel}
                      </div>
                      <div className="mt-1">{loc.phone}</div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <LocationIcon type="email" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                        {loc.emailLabel}
                      </div>
                      <div className="mt-1">{loc.email}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {items.length > featuredItems.length && !showAll && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center rounded-full border-2 border-brand-light bg-transparent px-8 py-3 text-sm font-bold text-brand-dark transition-all hover:bg-brand-light hover:text-white"
            >
              عرض جميع الفروع - View All Branches
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
