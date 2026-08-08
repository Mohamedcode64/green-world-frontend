import React from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { api } from '../lib/api.js'
import { normalizeImage } from '../utils/normalizeImage.js'
import { buildPaginationItems, clampPage } from '../utils/pagination.js'
import blogBannerImg from '../assets/images/Blogs/pannr plogs.png'
import BlogSidebar from '../components/blog/BlogSidebar.jsx'
import PageHero from '../components/common/PageHero.jsx'
import { useLanguage } from '../i18n/LanguageContext'

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
  })
}

export default function BlogGrid() {
  const [params, setParams] = useSearchParams()
  const page = Math.max(parseInt(params.get('page') || '1', 10) || 1, 1)

  const apiBase = import.meta.env.VITE_API_BASE_URL
  const { language, t } = useLanguage()

  const [blogs, setBlogs] = React.useState([])
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')
  const [categories, setCategories] = React.useState([])

  const [activeCategory, setActiveCategory] = React.useState('all')
  const [fading, setFading] = React.useState(false)

  // LOAD BLOGS
  React.useEffect(() => {
    let alive = true

    async function load() {
      try {
        setLoading(true)
        setError('')

        const res = await api.listBlogs({ page: 1, limit: 500 })

        if (!alive) return

        setBlogs(Array.isArray(res?.items) ? res.items : [])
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
  }, [])

  // LOAD CATEGORIES
  React.useEffect(() => {
    async function loadCats() {
      try {
        const res = await api.listBlogCategories()
        setCategories(Array.isArray(res) ? res : [])
      } catch {}
    }
    loadCats()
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

  const filteredPosts = React.useMemo(() => {
    if (activeCategory === 'all') return blogs
    return blogs.filter((post) => post?.category?._id === activeCategory)
  }, [blogs, activeCategory])

  const pageSize = 6
  const totalPages = Math.ceil(filteredPosts.length / pageSize)
  const currentPage = clampPage(page, totalPages)
  const paginationItems = React.useMemo(
    () => buildPaginationItems(currentPage, totalPages),
    [currentPage, totalPages],
  )

  React.useEffect(() => {
    if (page === currentPage) return
    const next = new URLSearchParams(params)
    if (currentPage === 1) {
      next.delete('page')
    } else {
      next.set('page', String(currentPage))
    }
    setParams(next, { replace: true })
  }, [page, currentPage, params, setParams])

  React.useEffect(() => {
    setFading(true)
    const id = window.setTimeout(() => setFading(false), 300)
    return () => window.clearTimeout(id)
  }, [activeCategory])

  const pagedPosts = React.useMemo(() => {
    const start = (currentPage - 1) * pageSize
    return filteredPosts.slice(start, start + pageSize)
  }, [filteredPosts, currentPage])

  function handleSelectCategory(value) {
    setActiveCategory(value)
    setPage(1)
  }

  const blogTitle = language === 'ar' ? 'المدونة' : 'Blog'

  return (
    <div className="bg-white">
      <PageHero
        title={blogTitle}
        backgroundImage={blogBannerImg}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: blogTitle },
        ]}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">

          {/* GRID FIXED */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* BLOG CONTENT */}
            <div className="lg:col-span-8">

              {loading && (
                <div className="bg-white p-8 rounded-2xl shadow">
                  {language === 'ar' ? 'جاري التحميل...' : 'Loading...'}
                </div>
              )}

              {error && (
                <div className="bg-white p-8 rounded-2xl shadow text-red-600">
                  {error}
                </div>
              )}

              {!loading && !error && pagedPosts.length === 0 && (
                <div className="bg-white p-8 rounded-2xl shadow">
                  {language === 'ar' ? 'لا توجد مقالات.' : 'No posts found.'}
                </div>
              )}

              {!loading && pagedPosts.length > 0 && (
                <div className={`grid gap-8 md:grid-cols-2 transition-opacity duration-300 ${fading ? 'opacity-60' : 'opacity-100'}`}>
                  {pagedPosts.map((b) => (
                    <article
                      key={b._id}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow transition duration-300 hover:shadow-xl"
                    >
                      <div className="h-56 bg-slate-100 overflow-hidden">
                        {b.coverImage && (
                          <img
                            src={normalizeImage(b.coverImage, apiBase)}
                            alt=""
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                        )}
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <div className="text-xs text-slate-500">
                          {formatDate(b.createdAt)}
                        </div>

                        <h2 className="mt-2 text-xl font-bold text-brand-dark">
                          <Link to={`/blog/${b.slug}`}>
                            {b.title}
                          </Link>
                        </h2>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-3">
                          {b.content}
                        </p>

                        <div className="mt-5 pt-2">
                          <Link
                            to={`/blog/${b.slug}`}
                            className="text-sm font-semibold text-brand-dark hover:text-brand-light"
                          >
                            {t('btn.readMore')}
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2" dir="ltr">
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
                    onClick={() => setPage(Math.min(Number(currentPage) + 1, totalPages))}
                    disabled={currentPage >= totalPages}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 shadow-sm transition duration-300 hover:border-brand-light hover:text-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                    aria-label="Next page"
                  >
                    {'>'}
                  </button>
                </div>
              )}

            </div>

            {/* SIDEBAR */}
            <div className="lg:col-span-4">
              <BlogSidebar
                categories={categories}
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
              />
            </div>

          </div>

        </div>
      </section>
    </div>
  )
}
