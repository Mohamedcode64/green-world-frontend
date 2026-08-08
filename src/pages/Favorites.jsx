import React from 'react'
import { Link } from 'react-router-dom'

import PageHero from '../components/common/PageHero.jsx'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { useFavorites } from '../hooks/useFavorites.js'
import { removeFavorite } from '../lib/favorites.js'
import { normalizeImage } from '../utils/normalizeImage.js'
import favoritesBanner from '../assets/images/Home/favorites_banner.png'

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
      <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 6l1 16h10l1-16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function Favorites() {
  const apiBase = import.meta.env.VITE_API_BASE_URL
  const { language } = useLanguage()
  const favorites = useFavorites()

  const title = language === 'ar' ? 'المفضلة' : 'Favorites'
  const emptyTitle = language === 'ar' ? 'لا توجد منتجات في المفضلة' : 'No favorites yet'
  const emptyDesc =
    language === 'ar'
      ? 'أضف منتجاتك المفضلة من الصفحة الرئيسية أو من المتجر لتظهر هنا.'
      : 'Save products from Home or Shop and they will appear here.'
  const browseLabel = language === 'ar' ? 'تصفح المتجر' : 'Browse Shop'
  const removeLabel = language === 'ar' ? 'إزالة' : 'Remove'

  return (
    <main className="bg-white">
      <PageHero
        title={title}
        backgroundImage={favoritesBanner}
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: title }]}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {!favorites.length ? (
            <div className="rounded-2xl bg-white p-10 text-center shadow">
              <div className="text-xl font-bold text-slate-900">{emptyTitle}</div>
              <div className="mx-auto mt-3 max-w-xl text-sm text-slate-500">{emptyDesc}</div>
              <div className="mt-8">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center rounded-full bg-brand-dark px-8 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-brand-light"
                >
                  {browseLabel}
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {favorites.map((p) => (
                <article
                  key={p.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <Link
                    to={p.to}
                    className="relative block h-56 overflow-hidden bg-slate-100"
                    aria-label={p.title || ''}
                  >
                    {p.image ? (
                      <img
                        src={normalizeImage(p.image, apiBase)}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        loading="lazy"
                        draggable={false}
                      />
                    ) : null}
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="text-sm font-bold text-brand-dark line-clamp-2">{p.title}</div>
                    {p.shortDescription ? (
                      <div className="mt-2 text-sm text-slate-500 line-clamp-2">{p.shortDescription}</div>
                    ) : null}

                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                      <Link
                        to={p.to}
                        className="text-sm font-semibold text-brand-dark hover:text-brand-light"
                      >
                        {language === 'ar' ? 'عرض التفاصيل' : 'View Details'}
                      </Link>

                      <button
                        type="button"
                        onClick={() => removeFavorite(p.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        aria-label={removeLabel}
                      >
                        <TrashIcon />
                        <span>{removeLabel}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
