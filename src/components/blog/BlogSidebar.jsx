import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'

import { api } from '../../lib/api.js'
import { normalizeImage } from '../../utils/normalizeImage.js'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function BlogSidebar({
  categories = [],
  loading = false,
  error = '',
  activeCategory = 'all',
  onSelectCategory = () => {},
}) {
  const apiBase = import.meta.env.VITE_API_BASE_URL
  const { language } = useLanguage()

  const [recent, setRecent] = React.useState([])
  const [recentLoading, setRecentLoading] = React.useState(false)
  const [recentError, setRecentError] = React.useState('')

  React.useEffect(() => {
    let alive = true

    async function loadRecent() {
      setRecentError('')
      setRecentLoading(true)
      try {
        const res = await api.listBlogs({ page: 1, limit: 3 })
        if (!alive) return
        setRecent(Array.isArray(res?.items) ? res.items : [])
      } catch (err) {
        if (!alive) return
        setRecentError(err.message)
      } finally {
        if (!alive) return
        setRecentLoading(false)
      }
    }

    loadRecent()
    return () => {
      alive = false
    }
  }, [])

  return (
    <aside className="space-y-8">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-2xl bg-white p-6 shadow-lg"
      >
        <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'الفئات' : 'Categories'}</div>

        {loading ? (
          <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
        ) : error ? (
          <div className="mt-4 text-sm text-red-600">{error}</div>
        ) : !categories.length ? (
          <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد فئات' : 'No categories'}</div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-100 bg-white">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={`flex w-full items-center justify-between px-4 py-3 text-sm transition duration-300 hover:bg-slate-50 ${
                activeCategory === 'all' ? 'bg-brand-light/10 font-semibold text-brand-dark' : 'text-slate-700'
              }`}
            >
              <span>{language === 'ar' ? 'الكل' : 'All'}</span>
              <span className="text-xs text-slate-500">
                {categories.reduce((sum, c) => sum + (Number(c.blogCount) || 0), 0)}
              </span>
            </button>

            {categories.map((c) => (
              <button
                key={c._id}
                type="button"
                onClick={() => onSelectCategory(c._id)}
                className={`flex w-full items-center justify-between px-4 py-3 text-sm transition duration-300 hover:bg-slate-50 ${
                  activeCategory === c._id ? 'bg-brand-light/10 font-semibold text-brand-dark' : 'text-slate-700'
                }`}
              >
                <span className="truncate">{c.name}</span>
                <span className="text-xs text-slate-500">{Number(c.blogCount) || 0}</span>
              </button>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-2xl bg-white p-6 shadow-lg"
      >
        <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'أحدث المنشورات' : 'Recent Posts'}</div>

        {recentLoading ? (
          <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
        ) : recentError ? (
          <div className="mt-4 text-sm text-red-600">{recentError}</div>
        ) : !recent.length ? (
          <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد منشورات' : 'No posts yet'}</div>
        ) : (
          <div className="mt-4 space-y-2">
            {recent.map((p) => (
              <Link
                key={p._id}
                to={`/blog/${p.slug}`}
                className="flex items-start gap-3 rounded-xl px-3 py-3 transition duration-300 hover:bg-slate-50"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {p.coverImage ? (
                    <img
                      src={normalizeImage(p.coverImage, apiBase)}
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
                  <div className="mt-1 text-xs text-slate-500">
                    {p.category?.name ? <span>{p.category.name}</span> : <span className="kv">—</span>}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="rounded-2xl bg-brand-dark p-6 text-white shadow-lg"
      >
        <div className="text-sm font-semibold">{language === 'ar' ? 'هل تحتاج للمساعدة؟' : 'Need Help?'}</div>
        <div className="mt-2 text-sm text-white/80">
          {language === 'ar' ? 'تواصل معنا للدعم والاستفسار عن المنتجات.' : 'Contact us for support and product inquiries.'}
        </div>
        <div className="mt-5">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-brand-light px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:brightness-95"
          >
            {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
          </Link>
        </div>
      </motion.div>
    </aside>
  )
}
