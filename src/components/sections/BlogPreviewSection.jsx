import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function BlogPreviewSection({ data }) {
  const items = Array.isArray(data?.items) ? data.items : []

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div variants={fadeUp} className="mx-auto max-w-2xl text-center">
            <div className="text-xs font-semibold uppercase tracking-widest text-brand-light">
              {data?.label}
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {data?.title}
            </h2>
            {data?.description ? (
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {data.description}
              </p>
            ) : null}
          </motion.div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((post, idx) => (
              <motion.article
                key={`${post.title || 'post'}-${idx}`}
                variants={fadeUp}
                className="group overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200 transition-all duration-300 hover:-translate-y-2 hover:shadow-md"
              >
                <div className="relative">
                  <div className="aspect-[16/10] w-full bg-slate-100">
                    <img
                      src={post.image}
                      alt=""
                      className="h-full w-full object-cover object-center"
                      draggable={false}
                    />
                  </div>

                  <div className="absolute left-4 top-4 inline-flex flex-col items-center justify-center rounded-lg bg-brand-light px-3 py-2 text-white shadow-sm">
                    <div className="text-sm font-bold leading-none">{post.date}</div>
                    <div className="mt-1 text-[10px] font-semibold leading-none tracking-widest">
                      {post.month}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="text-xs text-slate-500">
                    <span className="italic">{post.author}</span>
                    <span className="mx-2">•</span>
                    <span className="italic">{post.category}</span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-brand-light">
                    <Link to={post.link}>{post.title}</Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                    {post.excerpt}
                  </p>

                  <Link
                    to={post.link}
                    className="mt-5 inline-flex text-sm font-semibold text-brand-light transition-colors duration-200 hover:underline"
                  >
                    Read More
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
