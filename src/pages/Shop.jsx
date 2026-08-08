import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { api } from '../lib/api.js'
import { normalizeImage } from '../utils/normalizeImage.js'
import { buildPaginationItems, clampPage } from '../utils/pagination.js'
import PageHero from '../components/common/PageHero.jsx'
import shopHeroConfig from '../config/shopHero.config.js'
import { useLanguage } from '../i18n/LanguageContext'
import { useFavorites } from '../hooks/useFavorites.js'
import { toggleFavorite } from '../lib/favorites.js'

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
}

function safePrice(value) {
  if (value === undefined || value === null || value === '') return null
  const n = Number(value)
  if (Number.isNaN(n)) return null
  return n
}

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} aria-hidden="true" className="h-5 w-5">
      <path
        d="M12 21s-7-4.35-9.5-8.5C.6 9.02 2.44 5.5 6.2 5.5c1.93 0 3.3 1 3.8 1.7.5-.7 1.87-1.7 3.8-1.7 3.76 0 5.6 3.52 3.7 7-2.5 4.15-9.5 8.5-9.5 8.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const page = Math.max(parseInt(params.get('page') || '1', 10) || 1, 1)
  const { language, t } = useLanguage()

  const favorites = useFavorites()
  const favoriteIds = React.useMemo(() => new Set(favorites.map((x) => String(x?.id))), [favorites])

  const apiBase = import.meta.env.VITE_API_BASE_URL

  const [products, setProducts] = React.useState([])
  const [pagination, setPagination] = React.useState({ page: 1, limit: 6, total: 0, totalPages: 0 })
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  const [categories, setCategories] = React.useState([])

  const [latest, setLatest] = React.useState([])
  const [latestLoading, setLatestLoading] = React.useState(false)
  const [latestError, setLatestError] = React.useState('')

  const [sections, setSections] = React.useState([])
  const [sectionsLoading, setSectionsLoading] = React.useState(false)
  const [sectionsError, setSectionsError] = React.useState('')

  const currentPage = clampPage(page, pagination.totalPages)
  const paginationItems = React.useMemo(
    () => buildPaginationItems(currentPage, pagination.totalPages),
    [currentPage, pagination.totalPages],
  )

  React.useEffect(() => {
    let alive = true

    async function load() {
      setError('')
      setLoading(true)
      try {
        const res = await api.listProducts({ page, limit: 6 })
        if (!alive) return

        const nextPagination = {
          page: Number(res?.pagination?.page) || page,
          limit: Number(res?.pagination?.limit) || 6,
          total: Number(res?.pagination?.total) || 0,
          totalPages: Number(res?.pagination?.totalPages) || 0,
        }

        if (nextPagination.totalPages > 0 && page > nextPagination.totalPages) {
          const next = new URLSearchParams(window.location.search)
          next.set('page', String(nextPagination.totalPages))
          setParams(next, { replace: true })
          return
        }

        if (nextPagination.totalPages === 0 && page > 1) {
          const next = new URLSearchParams(window.location.search)
          next.delete('page')
          setParams(next, { replace: true })
          return
        }

        setProducts(Array.isArray(res?.products) ? res.products : [])
        setPagination(nextPagination)
      } catch (err) {
        if (!alive) return
        setError(err.message)
      } finally {
        if (!alive) return
        setLoading(false)
      }
    }

    load()
    return () => {
      alive = false
    }
  }, [page, setParams])

  React.useEffect(() => {
    let alive = true

    async function loadCats() {
      try {
        const res = await api.listCategories()
        if (!alive) return
        setCategories(Array.isArray(res) ? res : [])
      } catch {
        // ignore
      }
    }

    loadCats()
    return () => {
      alive = false
    }
  }, [])

  React.useEffect(() => {
    let alive = true

    async function loadSections() {
      setSectionsError('')
      setSectionsLoading(true)
      try {
        const res = await api.listShopSections()
        if (!alive) return
        setSections(Array.isArray(res?.items) ? res.items : [])
      } catch (err) {
        if (!alive) return
        setSectionsError(err.message)
      } finally {
        if (!alive) return
        setSectionsLoading(false)
      }
    }

    loadSections()
    return () => {
      alive = false
    }
  }, [])

  React.useEffect(() => {
    let alive = true

    async function loadLatest() {
      setLatestError('')
      setLatestLoading(true)
      try {
        const res = await api.listProducts({ page: 1, limit: 4, latest: true })
        if (!alive) return
        setLatest(Array.isArray(res?.products) ? res.products : [])
      } catch (err) {
        if (!alive) return
        setLatestError(err.message)
      } finally {
        if (!alive) return
        setLatestLoading(false)
      }
    }

    loadLatest()
    return () => {
      alive = false
    }
  }, [])

  function setPage(nextPage, options = {}) {
    const safeNext = Math.max(parseInt(String(nextPage), 10) || 1, 1)
    const next = new URLSearchParams(params)
    if (safeNext === 1) {
      next.delete('page')
    } else {
      next.set('page', String(safeNext))
    }
    setParams(next, { replace: options.replace ?? false })
  }

  const baseConfig = shopHeroConfig[language] || shopHeroConfig['en'] || shopHeroConfig

  return (
    <div className="bg-white">
      <PageHero
        title={baseConfig.title}
        backgroundImage={baseConfig.backgroundImage}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: baseConfig.title },
        ]}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
                {sectionsLoading ? (
                  <div className="text-sm text-slate-600">{language === 'ar' ? 'جاري التحميل...' : 'Loading sections...'}</div>
                ) : sectionsError ? (
                  <div className="text-sm text-red-600">{sectionsError}</div>
                ) : !sections.length ? (
                  <div className="text-sm text-slate-600">{language === 'ar' ? 'لا توجد أقسام للمتجر' : 'No shop sections yet.'}</div>
                ) : (
                  <>
                    <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'أقسام المتجر' : 'Shop'}</div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {sections.map((s) => (
                        <Link
                          key={s.key}
                          to={`/shop/${encodeURIComponent(s.key)}`}
                          className="rounded-2xl border border-slate-100 bg-white px-5 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                        >
                          <div className="text-sm font-semibold text-slate-900">{s.title}</div>
                          {s.buttonText ? (
                            <div className="mt-2 text-xs font-semibold text-brand-dark">{s.buttonText}</div>
                          ) : null}
                        </Link>
                      ))}
                    </div>
                  </>
                 )}
              </div>

              <div className="mt-10">
                {loading ? (
                  <div className="rounded-2xl bg-white p-8 shadow-lg">
                    <div className="text-sm text-slate-600">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
                  </div>
                ) : error ? (
                  <div className="rounded-2xl bg-white p-8 shadow-lg">
                    <div className="text-sm text-red-600">{error}</div>
                  </div>
                ) : !products.length ? (
                  <div className="rounded-2xl bg-white p-8 shadow-lg">
                    <div className="text-sm text-slate-600">{language === 'ar' ? 'لا توجد منتجات' : 'No products found.'}</div>
                  </div>
                ) : (
                  <div className="grid gap-8 md:grid-cols-2">
                    {products.map((p) => {
                      const price = safePrice(p.price)
                      const cat = p?.category || null
                      const catSlug = cat?.slug || 'all'
                      const hasValidPrice = typeof price === 'number' && price > 0
                      return (
                        <article
                          key={p._id}
                          className="group overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                          <div className="relative">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                const id = p?._id
                                if (!id) return
                                toggleFavorite({
                                  id,
                                  title: p?.title || '',
                                  image: p?.image || '',
                                  shortDescription: p?.shortDescription || '',
                                  to: `/shop/${encodeURIComponent(catSlug)}/${encodeURIComponent(p.slug)}`,
                                })
                              }}
                              aria-label="Favorite"
                              className={`absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition duration-300 hover:scale-110 ${
                                favoriteIds.has(String(p?._id))
                                  ? 'bg-white text-rose-600 shadow'
                                  : 'bg-white/90 text-slate-700 shadow-sm hover:text-rose-600'
                              }`}
                            >
                              <HeartIcon filled={favoriteIds.has(String(p?._id))} />
                            </button>
                            <div className="h-56 w-full bg-slate-100">
                              {p.image ? (
                                <img
                                  src={normalizeImage(p.image, apiBase)}
                                  alt=""
                                  className="h-full w-full object-cover"
                                  loading="lazy"
                                  draggable={false}
                                />
                              ) : null}
                            </div>

                            {p.isFeatured ? (
                              <div className="absolute left-4 top-4 inline-flex items-center rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-white shadow">
                                {language === 'ar' ? 'مميز' : 'Featured'}
                              </div>
                            ) : null}
                          </div>

                          <div className="p-6">
                            <div className="text-xs text-slate-500">
                              {formatDate(p.createdAt) ? <span>{formatDate(p.createdAt)}</span> : null}
                            </div>

                            <h2 className="mt-2 text-xl font-bold text-brand-dark transition-colors duration-200 group-hover:text-brand-light">
                              <Link to={`/shop/${encodeURIComponent(catSlug)}/${encodeURIComponent(p.slug)}`}>{p.title}</Link>
                            </h2>

                            {p.shortDescription ? (
                              <p className="mt-3 text-sm leading-relaxed text-slate-600 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                                {p.shortDescription}
                              </p>
                            ) : null}

                            {hasValidPrice ? (
                              <div className="mt-4 text-sm font-semibold text-brand-dark">${price}</div>
                            ) : null}

                            <div className="mt-6">
                              <Link
                                to={`/shop/${encodeURIComponent(catSlug)}/${encodeURIComponent(p.slug)}`}
                                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-brand-dark shadow-sm transition-all duration-[250ms] ease-[ease] hover:border-brand-light hover:bg-brand-light hover:text-white"
                              >
                                {t('btn.readMore')}
                              </Link>
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}

                {pagination.totalPages > 1 ? (
                  <div className="mt-12 flex items-center justify-center gap-2" dir="ltr">
                    <button
                      type="button"
                      onClick={() => setPage(Math.max(Number(currentPage) - 1, 1))}
                      disabled={currentPage <= 1}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:border-brand-light hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label="Previous page"
                    >
                      {'<'}
                    </button>

                    {paginationItems.map((item) => {
                      if (typeof item !== 'number') {
                        return (
                          <span
                            key={item}
                            className="inline-flex h-10 w-10 items-center justify-center text-sm font-semibold text-slate-400"
                            aria-hidden="true"
                          >
                            ...
                          </span>
                        )
                      }

                      const p = item
                      return (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPage(p)}
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border text-sm font-semibold shadow-sm transition duration-300 ${
                            p === currentPage
                              ? 'border-brand-light bg-brand-light text-white'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-light hover:text-brand-dark'
                          }`}
                          aria-label={`Page ${p}`}
                          aria-current={p === currentPage ? 'page' : undefined}
                        >
                          {p}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => setPage(Math.min(Number(currentPage) + 1, pagination.totalPages))}
                      disabled={currentPage >= pagination.totalPages}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:border-brand-light hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                      aria-label="Next page"
                    >
                      {'>'}
                    </button>
                  </div>
                ) : null}
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-8">
              <div className="rounded-2xl bg-white p-6 shadow-lg">
                <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'الفئات' : 'Categories'}</div>
                {!categories.length ? (
                  <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد فئات' : 'No categories'}</div>
                ) : (
                  <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-white">
                    <Link
                      to="/shop"
                      className="flex items-center justify-between px-4 py-3 text-sm text-slate-700 transition duration-300 hover:bg-slate-50"
                    >
                      <span>{language === 'ar' ? 'الكل' : 'All'}</span>
                    </Link>

                    {categories.map((c) => (
                      <Link
                        key={c._id}
                        to={`/shop/${encodeURIComponent(c.slug)}`}
                        className="flex items-center justify-between px-4 py-3 text-sm text-slate-700 transition duration-300 hover:bg-slate-50"
                      >
                        <span className="truncate">{c.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-white p-6 shadow-lg">
                <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'أحدث المنتجات' : 'Latest Products'}</div>

                {latestLoading ? (
                  <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
                ) : latestError ? (
                  <div className="mt-4 text-sm text-red-600">{latestError}</div>
                ) : !latest.length ? (
                  <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد منتجات' : 'No products yet'}</div>
                ) : (
                  <div className="mt-4 space-y-2">
                    {latest.map((p) => {
                      const cat = p?.category || null
                      const catSlug = cat?.slug || 'all'
                      return (
                        <Link
                          key={p._id}
                          to={`/shop/${encodeURIComponent(catSlug)}/${encodeURIComponent(p.slug)}`}
                          className="flex items-start gap-3 rounded-xl px-3 py-3 transition duration-300 hover:bg-slate-50"
                        >
                          <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            {p.image ? (
                              <img
                                src={normalizeImage(p.image, apiBase)}
                                alt=""
                                className="h-full w-full object-cover"
                                loading="lazy"
                                draggable={false}
                              />
                            ) : null}
                          </div>

                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-slate-900 transition-colors duration-200 hover:text-brand-light">
                              <span className="[display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] overflow-hidden">
                                {p.title}
                              </span>
                            </div>
                            {formatDate(p.createdAt) ? (
                              <div className="mt-1 text-xs text-slate-500">{formatDate(p.createdAt)}</div>
                            ) : null}
                          </div>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
