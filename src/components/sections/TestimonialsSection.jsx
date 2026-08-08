import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

function Star({ filled }) {
  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={filled ? 'h-4 w-4 text-brand-light' : 'h-4 w-4 text-brand-light/30'}
      fill="currentColor"
    >
      <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.62L10 0 7.19 6.62 0 7.24l5.46 4.73L3.82 19z" />
    </svg>
  )
}

function QuoteMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-24 w-24 text-slate-900/5"
      fill="currentColor"
    >
      <path d="M9.5 6.5H5.75C4.784 6.5 4 7.284 4 8.25V12c0 2.485 2.015 4.5 4.5 4.5h.75c.414 0 .75-.336.75-.75v-1.5a.75.75 0 0 0-.75-.75H8.5A2.5 2.5 0 0 1 6 11V9.5h3.5a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75Zm10 0h-3.75c-.966 0-1.75.784-1.75 1.75V12c0 2.485 2.015 4.5 4.5 4.5h.75c.414 0 .75-.336.75-.75v-1.5a.75.75 0 0 0-.75-.75H18.5A2.5 2.5 0 0 1 16 11V9.5h3.5a.75.75 0 0 0 .75-.75v-1.5a.75.75 0 0 0-.75-.75Z" />
    </svg>
  )
}

export default function TestimonialsSection({ data }) {
  const items = Array.isArray(data?.items) ? data.items : []

  return (
    <section className="bg-slate-50 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-brand-light">
            {data?.label}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {data?.title}
          </h2>
        </div>

        <div className="group mt-14">
          <div className="relative">
            <Swiper
              modules={[Autoplay, Navigation]}
              navigation={{
                prevEl: '.testimonials-prev',
                nextEl: '.testimonials-next',
              }}
              loop={true}
              speed={700}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              spaceBetween={24}
              slidesPerGroup={1}
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="pb-12"
            >
            {items.map((t, idx) => {
              const rating = Math.max(0, Math.min(5, Number(t.rating ?? 0)))

              return (
                <SwiperSlide key={`${t.name || 'testimonial'}-${idx}`} className="h-auto">
                  <div className="relative h-full rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="pointer-events-none absolute right-6 top-6">
                      <QuoteMark />
                    </div>

                    <div className="relative">
                      <div className="flex gap-4">
                        <div className="w-1 shrink-0 rounded-full bg-brand-light" />
                        <div>
                          <p className="text-sm italic leading-relaxed text-slate-600">
                            {t.text}
                          </p>

                          <div className="mt-5 flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} filled={i < rating} />
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-7 flex items-center gap-4">
                        <div className="h-11 w-11 overflow-hidden rounded-full ring-2 ring-brand-light/20">
                          <img
                            src={t.image}
                            alt=""
                            className="h-full w-full object-cover object-center"
                            draggable={false}
                          />
                        </div>

                        <div>
                          <div className="font-semibold text-slate-900">{t.name}</div>
                          <div className="text-sm text-slate-500">{t.role}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
            </Swiper>

            <button
              type="button"
              aria-label="Previous testimonial"
              className="testimonials-prev absolute left-0 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-brand-dark shadow-sm ring-1 ring-slate-200 transition-opacity duration-200 hover:bg-white group-hover:opacity-100 lg:block lg:opacity-60"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M12.79 15.77a.75.75 0 0 1-1.06.02L6.23 10.5a.75.75 0 0 1 0-1.06l5.5-5.29a.75.75 0 1 1 1.04 1.08L7.83 10l4.96 4.69a.75.75 0 0 1 .02 1.08Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Next testimonial"
              className="testimonials-next absolute right-0 top-1/2 z-10 hidden translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-brand-dark shadow-sm ring-1 ring-slate-200 transition-opacity duration-200 hover:bg-white group-hover:opacity-100 lg:block lg:opacity-60"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M7.21 4.23a.75.75 0 0 1 1.06-.02l5.5 5.29a.75.75 0 0 1 0 1.06l-5.5 5.29a.75.75 0 1 1-1.04-1.08L12.17 10 7.21 5.31a.75.75 0 0 1-.02-1.08Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
