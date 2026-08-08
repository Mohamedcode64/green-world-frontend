import React from 'react'
import { Link, useParams } from 'react-router-dom'

import { api } from '../lib/api.js'
import { normalizeImage } from '../utils/normalizeImage.js'
import PageHero from '../components/common/PageHero.jsx'
import shopHeroConfig from '../config/shopHero.config.js'
import { useLanguage } from '../i18n/LanguageContext'

function containsArabic(text) {
  return /[\u0600-\u06FF]/.test(String(text || ''))
}

function safePrice(value) {
  if (value === undefined || value === null || value === '') return null
  const n = Number(value)
  if (Number.isNaN(n)) return null
  return n
}

export default function ProductDetails() {
  const { categorySlug, productSlug } = useParams()
  const apiBase = import.meta.env.VITE_API_BASE_URL
  const { language, t } = useLanguage()

  const [product, setProduct] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  const [activeImage, setActiveImage] = React.useState('')

  const [selectedVariant, setSelectedVariant] = React.useState(null)

  const [switching, setSwitching] = React.useState(false)
  const imageRef = React.useRef(null)

  const [related, setRelated] = React.useState([])
  const [relatedLoading, setRelatedLoading] = React.useState(false)
  const [relatedError, setRelatedError] = React.useState('')

  const [comments, setComments] = React.useState([])
  const [commentsLoading, setCommentsLoading] = React.useState(false)
  const [commentsError, setCommentsError] = React.useState('')

  const [commentSuccess, setCommentSuccess] = React.useState('')
  const [commentSubmitting, setCommentSubmitting] = React.useState(false)
  const [commentForm, setCommentForm] = React.useState({ name: '', email: '', message: '' })

  React.useEffect(() => {
    let alive = true

    async function load() {
      setError('')
      setLoading(true)
      try {
        const data = await api.getProduct(productSlug)
        if (!alive) return
        setProduct(data)

        setSelectedVariant(null)

        const imgs = Array.isArray(data?.images) && data.images.length ? data.images : (data?.image ? [data.image] : [])
        setActiveImage(imgs[0] || '')
      } catch (err) {
        if (!alive) return
        setError(err.message)
      } finally {
        if (!alive) return
        setLoading(false)
      }
    }

    if (productSlug) load()
    return () => {
      alive = false
    }
  }, [productSlug])

  React.useEffect(() => {
    setSwitching(true)
    const id = window.setTimeout(() => setSwitching(false), 180)
    return () => window.clearTimeout(id)
  }, [selectedVariant?._id, product?._id])

  React.useEffect(() => {
    let alive = true

    async function loadComments() {
      if (!product?._id) return
      setCommentsError('')
      setCommentsLoading(true)
      try {
        const res = await api.listProductComments({ product: product._id, approved: true })
        if (!alive) return
        setComments(Array.isArray(res?.items) ? res.items : [])
      } catch (err) {
        if (!alive) return
        setCommentsError(err.message)
      } finally {
        if (!alive) return
        setCommentsLoading(false)
      }
    }

    loadComments()
    return () => {
      alive = false
    }
  }, [product?._id])

  React.useEffect(() => {
    let alive = true

    async function loadRelated() {
      if (!product?.category?.slug) return
      setRelatedError('')
      setRelatedLoading(true)
      try {
        const res = await api.listProducts({ page: 1, limit: 4, category: product.category.slug })
        if (!alive) return
        const items = Array.isArray(res?.products) ? res.products : []
        setRelated(items.filter((p) => p._id !== product._id))
      } catch (err) {
        if (!alive) return
        setRelatedError(err.message)
      } finally {
        if (!alive) return
        setRelatedLoading(false)
      }
    }

    loadRelated()
    return () => {
      alive = false
    }
  }, [product?._id, product?.category?.slug])

  const images = React.useMemo(() => {
    if (!product) return []
    if (Array.isArray(product.images) && product.images.length) return product.images
    if (product.image) return [product.image]
    return []
  }, [product])

  const variants = React.useMemo(() => {
    if (!product) return []
    const raw = Array.isArray(product.variants) ? product.variants : []
    return raw
      .filter((v) => v && v.name)
      .map((v, idx) => ({
        _id: v?._id ?? String(idx),
        name: String(v?.name || ''),
        price: safePrice(v?.price),
        description: String(v?.description || ''),
        image: String(v?.image || ''),
      }))
  }, [product])

  const displayProduct = selectedVariant || product

  const displayedPrice = safePrice(displayProduct?.price)
  const hasValidPrice = typeof displayedPrice === 'number' && displayedPrice > 0

  const displayedTitle = displayProduct?.title ?? product?.title
  const displayedShortDescription = displayProduct?.shortDescription ?? product?.shortDescription
  const displayedSize = displayProduct?.size ?? product?.size
  const displayedDescription = displayProduct?.description ?? product?.description

  const displayedImageSrcRaw = displayProduct?.image || product?.image || activeImage
  const displayedImageSrc = displayedImageSrcRaw ? normalizeImage(displayedImageSrcRaw, apiBase) : ''

  function maybeScrollToImage() {
    if (!imageRef.current) return
    try {
      const rect = imageRef.current.getBoundingClientRect()
      const outOfViewTop = rect.top < 0
      const outOfViewBottom = rect.top > window.innerHeight * 0.35
      if (!outOfViewTop && !outOfViewBottom) return
      imageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch {
      // ignore
    }
  }

  function updateCommentField(name, value) {
    setCommentForm((prev) => ({ ...prev, [name]: value }))
  }

  async function submitComment(e) {
    e.preventDefault()
    if (!product?._id) return

    setCommentsError('')
    setCommentSuccess('')
    if (commentSubmitting) return
    setCommentSubmitting(true)
    try {
      const payload = {
        product: product._id,
        name: String(commentForm.name || '').trim(),
        email: String(commentForm.email || '').trim(),
        message: String(commentForm.message || '').trim(),
      }

      if (!payload.name || !payload.message) {
        throw new Error('Name and message are required')
      }

      await api.createProductComment(payload)
      setCommentSuccess('تم إرسال التعليق للمراجعة')
      setCommentForm((s) => ({ ...s, message: '' }))
    } catch (err) {
      setCommentsError(err.message)
    } finally {
      setCommentSubmitting(false)
    }
  }

  return (
    <div className="bg-white">
      <PageHero
        title={product?.title || (language === 'ar' ? 'المنتجات' : 'Product')}
        backgroundImage={shopHeroConfig.backgroundImage}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.shop'), to: '/shop' },
          { label: categorySlug || product?.category?.slug || (language === 'ar' ? 'الفئة' : 'Category'), to: `/shop/${encodeURIComponent(categorySlug || product?.category?.slug || 'all')}` },
          { label: product?.title || (language === 'ar' ? 'المنتجات' : 'Product') },
        ]}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {loading ? (
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="text-sm text-slate-600">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
            </div>
          ) : error ? (
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="text-sm text-red-600">{error}</div>
            </div>
          ) : !product ? (
            <div className="rounded-2xl bg-white p-8 shadow-lg">
              <div className="text-sm text-slate-600">{language === 'ar' ? 'المنتج غير موجود.' : 'Product not found.'}</div>
            </div>
          ) : (
            <div className="mx-auto max-w-6xl px-4 py-12">
              <div className="grid gap-12 md:grid-cols-2 items-start">
                <div ref={imageRef} className="scroll-mt-24">
                  {displayedImageSrc ? (
                    <img
                      src={displayedImageSrc}
                      alt={displayedTitle || ''}
                      className="w-full rounded-2xl shadow-md bg-white object-contain"
                      loading="lazy"
                      draggable={false}
                    />
                  ) : null}

                  {images.length > 1 ? (
                    <div className="mt-5 grid grid-cols-4 gap-3">
                      {images.map((u) => (
                        <button
                          key={u}
                          type="button"
                          onClick={() => setActiveImage(u)}
                          className={`overflow-hidden rounded-xl border bg-white ${
                            u === activeImage ? 'border-brand-light' : 'border-slate-200'
                          }`}
                          aria-label="Select image"
                        >
                          <img
                            src={normalizeImage(u, apiBase)}
                            alt=""
                            className="h-20 w-full object-cover"
                            loading="lazy"
                            draggable={false}
                          />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>

                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h1 className="text-3xl font-bold text-gray-800">{displayedTitle}</h1>
                    <div className="h-9">
                      {selectedVariant ? (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedVariant(null)
                            maybeScrollToImage()
                          }}
                          className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-brand-light hover:text-brand-dark"
                        >
                          {language === 'ar' ? 'عرض المنتج الأصلي' : 'View Original Product'}
                        </button>
                      ) : null}
                    </div>
                  </div>

                  {hasValidPrice ? (
                    <div className="text-2xl font-semibold text-green-700">{displayedPrice} EGP</div>
                  ) : null}

                  {displayedShortDescription ? (
                    <p className={`text-gray-600 leading-relaxed ${containsArabic(displayedShortDescription) ? 'rtl-text' : ''}`}>
                      {displayedShortDescription}
                    </p>
                  ) : null}

                  {displayedSize ? (
                    <div className="inline-block bg-gray-100 px-4 py-2 rounded-lg text-sm text-gray-700 w-fit">
                      <span className="font-semibold">{language === 'ar' ? 'الحجم:' : 'Size:'}</span> {displayedSize}
                    </div>
                  ) : null}

                  {variants.length > 0 ? (
                    <div className={`flex flex-wrap gap-3 mt-2 transition-opacity duration-200 ${switching ? 'opacity-80' : 'opacity-100'}`}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVariant(null)
                          maybeScrollToImage()
                        }}
                        className={`px-4 py-2 rounded-lg border transition ${
                          !selectedVariant
                            ? 'border-brand-light bg-brand-light/10 text-brand-dark'
                            : 'border-gray-300 hover:border-green-500'
                        }`}
                      >
                        {language === 'ar' ? 'المنتج الأصلي' : 'Original Product'}
                      </button>
                      {variants.map((v) => (
                        <button
                          key={v._id}
                          type="button"
                          onClick={() => {
                            setSelectedVariant(v)
                            if (v.image) setActiveImage(v.image)
                            maybeScrollToImage()
                          }}
                          className={`px-4 py-2 rounded-lg border transition duration-200 ${
                            selectedVariant?._id === v._id
                              ? 'border-brand-light bg-brand-light/10 text-brand-dark'
                              : 'border-gray-300 hover:border-green-500'
                          }`}
                        >
                          {v.name}
                        </button>
                      ))}
                    </div>
                  ) : null}

                  {displayedDescription ? (
                    <div className={`mt-3 text-sm leading-relaxed text-slate-700 transition-opacity duration-200 ${switching ? 'opacity-80' : 'opacity-100'} ${containsArabic(displayedDescription) ? 'rtl-text' : ''}`}>
                      {String(displayedDescription || '')
                        .split('\n')
                        .map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                    </div>
                  ) : null}

                  {product.category?.name ? (
                    <div className="mt-2 text-sm">
                      <span className="font-semibold text-brand-dark">{language === 'ar' ? 'التصنيف:' : 'Category:'}</span>{' '}
                      <Link
                        to={`/shop/${encodeURIComponent(product.category.slug || categorySlug || 'all')}`}
                        className="text-brand-light hover:underline"
                      >
                        {product.category.name}
                      </Link>
                    </div>
                  ) : null}
                </div>
              </div>

              {!relatedLoading && !relatedError && related.length > 0 ? (
                <div className="mt-20">
                  <h3 className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'منتجات مشابهة' : 'Related Products'}</h3>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {related.slice(0, 4).map((p) => (
                      <Link
                        key={p._id}
                        to={`/shop/${encodeURIComponent(p.category?.slug || 'all')}/${encodeURIComponent(p.slug)}`}
                        className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="h-44 w-full bg-slate-100">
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
                        <div className="p-5">
                          <div className="text-sm font-semibold text-slate-900 group-hover:text-brand-light">
                            {p.title}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-12 rounded-2xl bg-white p-6 shadow-lg sm:p-8">
                  <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'التعليقات' : 'Comments'}</div>

                  {commentsLoading ? (
                    <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
                  ) : commentsError ? (
                    <div className="mt-4 text-sm text-red-600">{commentsError}</div>
                  ) : !comments.length ? (
                    <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد تعليقات' : 'No comments yet'}</div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {comments.map((c) => (
                        <div key={c._id} className="rounded-2xl border border-slate-100 bg-white p-5">
                          <div className="text-sm font-semibold text-slate-900">{c.name}</div>
                          <div className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{c.message}</div>
                          {c.createdAt ? (
                            <div className="mt-3 text-xs text-slate-500" dir="ltr">{new Date(c.createdAt).toLocaleString()}</div>
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-10">
                    <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'اترك تعليقا' : 'Leave a Reply'}</div>

                    {commentsError ? (
                      <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                        {commentsError}
                      </div>
                    ) : null}

                    {commentSuccess ? (
                      <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                        {commentSuccess}
                      </div>
                    ) : null}

                    <form className="mt-6 grid gap-4" onSubmit={submitComment}>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                          placeholder={language === 'ar' ? 'الاسم' : 'Name'}
                          value={commentForm.name}
                          onChange={(e) => updateCommentField('name', e.target.value)}
                        />
                        <input
                          type="email"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                          placeholder={language === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (optional)'}
                          value={commentForm.email}
                          onChange={(e) => updateCommentField('email', e.target.value)}
                        />
                      </div>

                      <textarea
                        rows={5}
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                        placeholder={language === 'ar' ? 'التعليق' : 'Comment'}
                        value={commentForm.message}
                        onChange={(e) => updateCommentField('message', e.target.value)}
                      />

                      <button
                        type="submit"
                        disabled={commentSubmitting}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {commentSubmitting ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...') : (language === 'ar' ? 'إرسال التعليق' : 'Submit Comment')}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
          )}
        </div>
      </section>

      <div className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="text-center text-xs text-slate-500">© {new Date().getFullYear()} Green World</div>
        </div>
      </div>
    </div>
  )
}
