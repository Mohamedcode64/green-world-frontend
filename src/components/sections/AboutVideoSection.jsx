import React from 'react'

export default function AboutVideoSection({ videoSrc }) {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          
          <div className="order-2 lg:order-1 flex flex-col justify-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              تطوير مستدام ورؤية شاملة
            </h2>
            <ul className="mb-8 space-y-4">
              {[
                'تطوير منتجات صحية مستوحاة من الطبيعة',
                'الاعتماد على البحث والتطوير والابتكار العلمي',
                'الالتزام بالجودة والسلامة في جميع مراحل الإنتاج',
                'التوسع العالمي مع الحفاظ على القيم الأساسية',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-4 text-lg text-slate-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light/20 text-brand-dark">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div>
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="inline-flex items-center justify-center rounded-full bg-brand-dark px-8 py-3 text-[15px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand-light"
              >
                اعرف المزيد
              </button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-3xl bg-brand-dark/5 shadow-2xl p-2 sm:p-4">
              <div className="relative overflow-hidden rounded-2xl bg-black aspect-video">
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  controls
                  preload="metadata"
                  poster=""
                >
                  <source src={videoSrc} type="video/mp4" />
                  متصفحك لا يدعم تشغيل هذا الفيديو.
                </video>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
