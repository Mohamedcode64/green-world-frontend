import React from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"

import s1 from "../../assets/images/service1.png"
import s2 from "../../assets/images/service2.png"
import s3 from "../../assets/images/service3.png"
import s4 from "../../assets/images/service4.png"
import s5 from "../../assets/images/service5.png"
import s6 from "../../assets/images/service6.png"
import s7 from "../../assets/images/service7.png"
import s8 from "../../assets/images/service8.png"

const imageMap = {
  service1: s1,
  service2: s2,
  service3: s3,
  service4: s4,
  service5: s5,
  service6: s6,
  service7: s7,
  service8: s8,
}

export default function ServicesSection({ data }) {
  const prevRef = React.useRef(null)
  const nextRef = React.useRef(null)

  return (
    <section className="relative bg-gradient-to-b from-white to-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* ================= HEADER ================= */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">

          <div>
            <div className="inline-flex rounded-full border border-brand-dark/20 bg-brand-dark/5 px-5 py-2 text-xs font-medium text-brand-dark">
              {data.badge}
            </div>

            <h2 className="mt-6 text-4xl font-bold text-brand-dark md:text-5xl">
              {data.title}
            </h2>

            <p className="mt-4 max-w-2xl text-slate-600">
              {data.description}
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-3">
            <button
              ref={prevRef}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-xl shadow-sm transition hover:shadow-md"
            >
              ‹
            </button>

            <button
              ref={nextRef}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-xl shadow-sm transition hover:shadow-md"
            >
              ›
            </button>
          </div>
        </div>

        {/* ================= SLIDER ================= */}
        <div>
          <Swiper
            modules={[Navigation]}
            spaceBetween={24}
            slidesPerView={4}
            slidesPerGroup={4}
            loop
            breakpoints={{
              0: { slidesPerView: 1, slidesPerGroup: 1 },
              640: { slidesPerView: 2, slidesPerGroup: 2 },
              1024: { slidesPerView: 4, slidesPerGroup: 4 },
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current
              swiper.params.navigation.nextEl = nextRef.current
            }}
            onInit={(swiper) => {
              // eslint-disable-next-line no-console
              console.log(swiper.params.slidesPerView)
            }}
            onBreakpoint={(swiper) => {
              // eslint-disable-next-line no-console
              console.log(swiper.params.slidesPerView)
            }}
          >
          {data.items.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="group h-full rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                {/* Image */}
                <div className="aspect-[4/3] flex items-center justify-center rounded-t-3xl bg-gray-50 p-6">
                  <img
                    src={imageMap[item.image]}
                    alt={item.title}
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                    draggable={false}
                  />
                </div>

                {/* Content */}
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-brand-dark">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600">
                    {item.description}
                  </p>

                  <div className="mt-6">
                    <button className="rounded-full bg-brand-dark px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-light">
                      Read More
                    </button>
                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
          </Swiper>
        </div>

      </div>
    </section>
  )
}
