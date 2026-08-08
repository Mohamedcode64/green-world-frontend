import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function ContactHero({ data }) {
  const breadcrumb = data?.breadcrumb

  return (
    <section className="relative h-[50vh] min-h-[360px]">
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="show"
        className="absolute inset-0"
      >
        {data?.backgroundImage ? (
          <img
            src={data.backgroundImage}
            alt=""
            className="h-full w-full object-cover object-center"
            draggable={false}
          />
        ) : null}
        <div className="absolute inset-0 bg-brand-dark/70" />
      </motion.div>

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6">
        <div className="w-full text-center">
          <motion.h1
            variants={fadeIn}
            initial="hidden"
            animate="show"
            className="text-4xl font-bold tracking-tight text-white sm:text-5xl"
          >
            {data?.title}
          </motion.h1>

          {breadcrumb ? (
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="show"
              className="mt-4 text-sm text-white/85"
            >
              <Link to={breadcrumb.homeLink} className="transition-colors hover:text-white">
                {breadcrumb.homeText}
              </Link>
              <span className="mx-2 text-white/60">/</span>
              <span className="font-semibold text-brand-light">{breadcrumb.currentText}</span>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
