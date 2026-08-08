import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'

import { api } from '../lib/api.js'
import { normalizeImage } from '../utils/normalizeImage.js'
import BlogSidebar from '../components/blog/BlogSidebar.jsx'
import PageHero from '../components/common/PageHero.jsx'
import { useLanguage } from '../i18n/LanguageContext'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

function canNativeShare() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function'
}

function openShare(url) {
  if (!url) return
  const w = 600
  const h = 600
  const dualScreenLeft = window.screenLeft !== undefined ? window.screenLeft : window.screenX
  const dualScreenTop = window.screenTop !== undefined ? window.screenTop : window.screenY
  const width = window.innerWidth || document.documentElement.clientWidth || screen.width
  const height = window.innerHeight || document.documentElement.clientHeight || screen.height
  const left = width / 2 - w / 2 + dualScreenLeft
  const top = height / 2 - h / 2 + dualScreenTop

  window.open(url, 'share', `scrollbars=yes,width=${w},height=${h},top=${top},left=${left}`)
}

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: '2-digit' })
}

function containsArabic(text) {
  return /[\u0600-\u06FF]/.test(String(text || ''))
}

function ShareIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18 8a3 3 0 1 0-2.8-4H15a3 3 0 0 0 0 6h.2A3 3 0 0 0 18 8Zm-12 8a3 3 0 1 0 2.8 4H9a3 3 0 0 0 0-6h-.2A3 3 0 0 0 6 16Zm12 0a3 3 0 1 0 2.8 4H21a3 3 0 0 0 0-6h-.2A3 3 0 0 0 18 16ZM9.3 13.2l6-3.2m-6 0 6 3.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function BlogDetails() {
  const { slug } = useParams()
  const { language, t } = useLanguage()

  const apiBase = import.meta.env.VITE_API_BASE_URL

  const [post, setPost] = React.useState(null)
  const [loading, setLoading] = React.useState(false)
  const [error, setError] = React.useState('')

  const [categories, setCategories] = React.useState([])
  const [catsLoading, setCatsLoading] = React.useState(false)
  const [catsError, setCatsError] = React.useState('')

  const [approvedComments, setApprovedComments] = React.useState([])
  const [approvedLoading, setApprovedLoading] = React.useState(false)
  const [approvedError, setApprovedError] = React.useState('')

  React.useEffect(() => {
    let alive = true

    async function load() {
      setError('')
      setLoading(true)
      try {
        const data = await api.getBlogBySlug(slug)
        if (!alive) return
        setPost(data)
      } catch (err) {
        if (!alive) return
        setError(err.message)
      } finally {
        if (!alive) return
        setLoading(false)
      }
    }

    if (slug) load()
    return () => {
      alive = false
    }
  }, [slug])

  React.useEffect(() => {
    let alive = true

    async function loadCats() {
      setCatsError('')
      setCatsLoading(true)
      try {
        const res = await api.listBlogCategories()
        if (!alive) return
        setCategories(Array.isArray(res) ? res : [])
      } catch (err) {
        if (!alive) return
        setCatsError(err.message)
      } finally {
        if (!alive) return
        setCatsLoading(false)
      }
    }

    loadCats()
    return () => {
      alive = false
    }
  }, [])

  React.useEffect(() => {
    let alive = true

    async function loadApproved() {
      setApprovedError('')
      setApprovedLoading(true)
      try {
        const res = await api.getApprovedComments(slug)
        if (!alive) return
        setApprovedComments(Array.isArray(res?.items) ? res.items : [])
      } catch (err) {
        if (!alive) return
        setApprovedError(err.message)
      } finally {
        if (!alive) return
        setApprovedLoading(false)
      }
    }

    if (slug) loadApproved()
    return () => {
      alive = false
    }
  }, [slug])

  const cat = post?.category || null
  const tags = Array.isArray(post?.tags) ? post.tags : []

  const [comment, setComment] = React.useState({ name: '', email: '', text: '' })
  const [commentError, setCommentError] = React.useState('')
  const [commentSuccess, setCommentSuccess] = React.useState('')
  const [commentSubmitting, setCommentSubmitting] = React.useState(false)

  const shareUrl = React.useMemo(() => {
    if (typeof window === 'undefined') return ''
    return window.location.href
  }, [slug])

  const shareText = post?.title ? String(post.title) : 'Blog'

  async function shareNative() {
    if (!canNativeShare()) return false
    try {
      await navigator.share({ title: shareText, url: shareUrl })
      return true
    } catch (err) {
      return false
    }
  }

  async function submitComment(e) {
    e.preventDefault()
    setCommentError('')
    setCommentSuccess('')

    if (commentSubmitting) return

    const name = String(comment.name || '').trim()
    const email = String(comment.email || '').trim()
    const text = String(comment.text || '').trim()

    if (!name || !text) {
      setCommentError('Please fill in all fields.')
      return
    }

    if (email) {
      const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      if (!isValidEmail) {
        setCommentError('Please enter a valid email address.')
        return
      }
    }

    try {
      setCommentSubmitting(true)
      await api.createComment(post._id, { name, email, text })
      setCommentSuccess('تم إرسال التعليق للمراجعة')
      setComment((s) => ({ ...s, text: '' }))
    } catch (err) {
      setCommentError(err.message)
    } finally {
      setCommentSubmitting(false)
    }
  }

  return (
    <div className="bg-white">
      <PageHero
        title={post?.title || (language === 'ar' ? 'المدونة' : 'Blog')}
        backgroundImage="/images/blog-hero.jpg"
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('nav.blog'), to: '/blog' },
          { label: post?.title || (language === 'ar' ? 'مقال' : 'Post') },
        ]}
      />

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {loading ? (
                <div className="rounded-2xl bg-white p-8 shadow-lg">
                  <div className="text-sm text-slate-600">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
                </div>
              ) : error ? (
                <div className="rounded-2xl bg-white p-8 shadow-lg">
                  <div className="text-sm text-red-600">{error}</div>
                </div>
              ) : !post ? (
                <div className="rounded-2xl bg-white p-8 shadow-lg">
                  <div className="text-sm text-slate-600">{language === 'ar' ? 'المقال غير موجود.' : 'Post not found.'}</div>
                </div>
              ) : (
                <div className="space-y-8">
                  <motion.div variants={fadeUp} initial="hidden" animate="show" className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
                    <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'التعليقات' : 'Comments'}</div>

                    {approvedLoading ? (
                      <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'جاري التحميل...' : 'Loading...'}</div>
                    ) : approvedError ? (
                      <div className="mt-4 text-sm text-red-600">{approvedError}</div>
                    ) : !approvedComments.length ? (
                      <div className="mt-4 text-sm text-slate-500">{language === 'ar' ? 'لا توجد تعليقات' : 'No comments yet'}</div>
                    ) : (
                      <div className="mt-5 space-y-4">
                        {approvedComments.map((c) => (
                          <div key={c._id} className="rounded-xl border border-slate-100 bg-white px-4 py-4">
                            <div className="text-sm font-semibold text-slate-900">{c.name}</div>
                            <div className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{c.text}</div>
                            {c.createdAt ? (
                              <div className="mt-2 text-xs text-slate-500">{formatDate(c.createdAt)}</div>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>

                  <motion.div variants={fadeUp} initial="hidden" animate="show">
                    <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
                      <div className="w-full bg-slate-100">
                        {post.coverImage ? (
                          <img
                            src={normalizeImage(post.coverImage, apiBase)}
                            alt=""
                            className="max-h-[520px] w-full object-contain"
                            loading="lazy"
                            draggable={false}
                          />
                        ) : null}
                      </div>

                      <div className="p-6 sm:p-10">
                        {cat?.name ? (
                          <div className="inline-flex items-center rounded-full bg-brand-light px-3 py-1 text-xs font-semibold text-white">
                            {cat.name}
                          </div>
                        ) : null}

                        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">{post.title}</h2>

                        <div className="mt-2 text-sm text-slate-500">
                          {formatDate(post.createdAt) ? <span>{formatDate(post.createdAt)}</span> : null}
                        </div>

                        {post.content ? (
                          <div
                            className={`prose prose-lg max-w-none prose-green mt-6 whitespace-pre-wrap ${
                              containsArabic(post.content) ? 'rtl-text' : ''
                            }`}
                          >
                            {post.content}
                          </div>
                        ) : null}

                        {tags.length ? (
                          <div className="mt-8">
                            <div className="text-sm font-semibold text-brand-dark">{language === 'ar' ? 'الكلمات المفتاحية' : 'Tags'}</div>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {tags.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-full bg-brand-light/10 px-3 py-1 text-xs font-semibold text-brand-dark"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        <div className="mt-10 flex items-center justify-between gap-3">
                          <div className="text-sm font-semibold text-brand-dark">{language === 'ar' ? 'مشاركة' : 'Share'}</div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-300 hover:border-brand-light hover:text-brand-dark"
                              aria-label="Share"
                              onClick={() => {
                                shareNative().then((did) => {
                                  if (did) return
                                  const u = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`
                                  openShare(u)
                                })
                              }}
                            >
                              <ShareIcon />
                            </button>

                            <button
                              type="button"
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-300 hover:border-brand-light hover:text-brand-dark"
                              aria-label="Share on X"
                              onClick={() => {
                                const u = `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`
                                openShare(u)
                              }}
                            >
                              <span className="text-sm font-bold">X</span>
                            </button>

                            <button
                              type="button"
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-300 hover:border-brand-light hover:text-brand-dark"
                              aria-label="Share on WhatsApp"
                              onClick={() => {
                                const u = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`
                                openShare(u)
                              }}
                            >
                              <span className="text-sm font-bold">WA</span>
                            </button>

                            <button
                              type="button"
                              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-300 hover:border-brand-light hover:text-brand-dark"
                              aria-label="Share on LinkedIn"
                              onClick={() => {
                                const u = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
                                openShare(u)
                              }}
                            >
                              <span className="text-sm font-bold">in</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={fadeUp} initial="hidden" animate="show" className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
                    <div className="text-lg font-bold text-brand-dark">{language === 'ar' ? 'اترك تعليقا' : 'Leave a Reply'}</div>

                    {commentError ? (
                      <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
                        {commentError}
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
                          value={comment.name}
                          onChange={(e) => setComment((s) => ({ ...s, name: e.target.value }))}
                        />
                        <input
                          type="email"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                          placeholder={language === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                          value={comment.email}
                          onChange={(e) => setComment((s) => ({ ...s, email: e.target.value }))}
                        />
                      </div>
                      <textarea
                        rows={5}
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                        placeholder={language === 'ar' ? 'التعليق' : 'Comment'}
                        value={comment.text}
                        onChange={(e) => setComment((s) => ({ ...s, text: e.target.value }))}
                      />
                      <button
                        type="submit"
                        disabled={commentSubmitting}
                        className="inline-flex w-full items-center justify-center rounded-xl bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {commentSubmitting ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...') : (language === 'ar' ? 'إرسال التعليق' : 'Submit Comment')}
                      </button>
                    </form>
                  </motion.div>
                </div>
              )}
            </div>

            <div className="lg:col-span-4">
              <BlogSidebar categories={categories} loading={catsLoading} error={catsError} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
