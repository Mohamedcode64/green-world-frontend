import React from "react"
import { motion } from "framer-motion"

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
}

const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8 } },
}

export default function AboutSection({ data }) {
  return (
    <section className="relative bg-white py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative grid items-start gap-12 lg:grid-cols-12 lg:items-center lg:pb-24">

          {/* LEFT IMAGE */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-8"
          >
            <div className="group relative overflow-hidden rounded-3xl shadow-xl">
              <div className="aspect-[16/10] w-full">
                <img
                  src={data.aboutImage}
                  alt=""
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-black/5" />
            </div>
          </motion.div>

          {/* RIGHT OVERLAY CARD */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="relative z-10 lg:absolute lg:right-0 lg:top-1/2 lg:w-[46%] lg:-translate-y-1/2"
          >
            <div className="mt-6 rounded-3xl bg-brand-dark px-8 py-10 text-white shadow-2xl sm:px-10 sm:py-12 lg:mt-0 lg:px-12 lg:py-14">

              <div className="text-xs font-semibold uppercase tracking-widest text-brand-light/90">
                {data.label}
              </div>

              <h2 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">
                {data.title}
              </h2>

              <div className="mt-7 grid gap-7 lg:grid-cols-2 lg:items-start">

                {/* Paragraph */}
                <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                  {data.description}
                </p>

                {/* Small Image beside paragraph */}
                {data.smallImage ? (
                  <div className="overflow-hidden rounded-2xl ring-1 ring-white/10">
                    <div className="aspect-[4/3] w-full">
                      <img
                        src={data.smallImage}
                        alt=""
                        className="h-full w-full object-cover object-center"
                        draggable={false}
                      />
                    </div>
                  </div>
                ) : null}

              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
