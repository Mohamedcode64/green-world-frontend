import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import { featuredProductsContent } from '../../config/home.content'
import { api } from '../../lib/api'
import { normalizeImage } from '../../utils/normalizeImage'
import { useFavorites } from '../../hooks/useFavorites.js'
import { toggleFavorite } from '../../lib/favorites.js'

const apiBase = import.meta.env.VITE_API_BASE_URL

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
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
const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
}
const headerVariant = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M17 8l4 4m0 0l-4 4m4-4H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ProductCard({ product, viewDetailsLabel, isFav, onToggleFav }) {
  const cat = product?.category || null
  const catSlug = cat?.slug || 'all'
  const to = `/shop/${encodeURIComponent(catSlug)}/${encodeURIComponent(product.slug)}`

  return (
    <motion.article
      variants={cardVariant}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-light/30 hover:shadow-xl"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onToggleFav?.(product, to)
          }}
          aria-label="Favorite"
          className={`absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition duration-300 hover:scale-110 ${
            isFav
              ? 'bg-white text-rose-600 shadow'
              : 'bg-white/90 text-slate-700 shadow-sm hover:text-rose-600'
          }`}
        >
          <HeartIcon filled={Boolean(isFav)} />
        </button>
        {product.image ? (
          <img
            src={normalizeImage(product.image, apiBase)}
            alt={product.title || ''}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-brand-dark/10 to-brand-light/10">
            <svg className="h-12 w-12 text-brand-dark/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        )}
        {/* Top accent bar on hover */}
        <div className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-brand-light to-brand-dark transition-transform duration-500 group-hover:scale-x-100" />
        {product.isFeatured && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-light px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {cat?.name && (
          <div className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-brand-light">
            {cat.name}
          </div>
        )}
        <h3 className="line-clamp-2 text-base font-bold leading-snug text-brand-dark transition-colors duration-200 group-hover:text-brand-light">
          {product.title}
        </h3>
        {product.shortDescription && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {product.shortDescription}
          </p>
        )}
        <div className="mt-auto pt-5">
          <Link
            to={to}
            className="inline-flex items-center gap-2 rounded-full border border-brand-dark/20 px-5 py-2 text-xs font-semibold text-brand-dark transition-all duration-250 hover:border-brand-light hover:bg-brand-light hover:text-white"
          >
            {viewDetailsLabel}
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowIcon />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}

export default function HomeFeaturedProducts() {
  const { language } = useLanguage()
  const content = featuredProductsContent[language] || featuredProductsContent['en']

  const favorites = useFavorites()

  const [products, setProducts] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    let alive = true
    setLoading(true)

    async function load() {
      try {
        // Fetch slightly more than we need to allow balanced selection
        const res = await api.listProducts({ page: 1, limit: 12 })
        if (!alive) return
        const all = Array.isArray(res?.products) ? res.products : []

        // Strategy: balance across categories, max 8 total
        const buckets = {}
        for (const p of all) {
          const key = p?.category?.slug || '__none__'
          if (!buckets[key]) buckets[key] = []
          buckets[key].push(p)
        }

        const selected = []
        // Round-robin across buckets until 8
        let rounds = 3
        while (selected.length < 8 && rounds-- > 0) {
          for (const key of Object.keys(buckets)) {
            if (selected.length >= 8) break
            if (buckets[key].length > 0) {
              selected.push(buckets[key].shift())
            }
          }
        }

        setProducts(selected)
      } catch {
        // silent fail — section just won't render
        setProducts([])
      } finally {
        if (alive) setLoading(false)
      }
    }

    load()
    return () => { alive = false }
  }, [])

  // Don't render section at all if no products and not loading
  if (!loading && !products.length) return null

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
          className="mb-12 text-center"
        >
          <motion.div variants={headerVariant}>
            <span className="inline-flex items-center rounded-full border border-brand-dark/20 bg-brand-dark/6 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-dark">
              {content.badge}
            </span>
          </motion.div>
          <motion.h2
            variants={headerVariant}
            className="mt-4 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl"
          >
            {content.title}
          </motion.h2>
          <motion.p variants={headerVariant} className="mx-auto mt-4 max-w-xl text-sm text-slate-500 sm:text-base">
            {content.description}
          </motion.p>
        </motion.div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl bg-slate-100" style={{ height: 310 }} />
            ))}
          </div>
        )}

        {/* Products grid */}
        {!loading && products.length > 0 && (
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          >
            {products.map((p) => (
              <ProductCard
                key={p._id}
                product={p}
                viewDetailsLabel={content.viewDetails}
                isFav={favorites.some((x) => String(x?.id) === String(p?._id))}
                onToggleFav={(product, to) => {
                  toggleFavorite({
                    id: product?._id,
                    title: product?.title || '',
                    image: product?.image || '',
                    shortDescription: product?.shortDescription || '',
                    to,
                  })
                }}
              />
            ))}
          </motion.div>
        )}

        {/* CTA */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Link
              to={content.cta.to}
              className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-dark/20 transition-all duration-300 hover:bg-brand-light"
            >
              {content.cta.label}
              <ArrowIcon />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}
