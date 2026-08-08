import React, { useEffect, useState, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import PageHero from '../components/common/PageHero.jsx'
import { api } from '../lib/api.js'
import searchHeroBg from '../assets/images/Searsh/pannar searsh.png'

const STATIC_PAGES = {
  ar: [
    { title: 'الرئيسية', type: 'Page', link: '/', snippet: 'الصفحة الرئيسية لموقع جرين وورلد الرسمي' },
    { title: 'اتصل بنا', type: 'Page', link: '/contact', snippet: 'تواصل مع المقر الرئيسي والفروع العالمية' },
    { title: 'من نحن', type: 'Page', link: '/about', snippet: 'الملف التعريفي للشركة، الفعاليات وثقافة الشركة' },
    { title: 'الأعمال', type: 'Page', link: '/business', snippet: 'نموذج العمل والتدريب وفروع الخدمات العالمية' },
    { title: 'الخدمات', type: 'Page', link: '/business/service', snippet: 'الخدمات وتوجيه الفروع حول العالم' },
    { title: 'المتجر', type: 'Page', link: '/shop', snippet: 'تصفح منتجات جرين وورلد الصحية والطبيعية' },
    { title: 'المدونة', type: 'Page', link: '/blog', snippet: 'أحدث الأخبار الصحية والتحديثات من جرين وورلد' },
  ],
  en: [
    { title: 'Home', type: 'Page', link: '/', snippet: 'Green World Official Website Home' },
    { title: 'Contact Us', type: 'Page', link: '/contact', snippet: 'HQ and global branches contact information.' },
    { title: 'About Us', type: 'Page', link: '/about', snippet: 'Company profile, leaders, events, and culture.' },
    { title: 'Business', type: 'Page', link: '/business', snippet: 'Business model, training, and global service branches.' },
    { title: 'Service', type: 'Page', link: '/business/service', snippet: 'Global service and branch directory.' },
    { title: 'Shop', type: 'Page', link: '/shop', snippet: 'Browse Green World natural and health products.' },
    { title: 'Blogs', type: 'Page', link: '/blog', snippet: 'Latest health news and updates from Green World.' },
  ]
};

export default function SearchResults() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const { language, t } = useLanguage()
  
  const [products, setProducts] = useState([])
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let alive = true
    async function loadData() {
      if (!query.trim()) return
      
      setLoading(true)
      try {
        const [prodRes, blogRes] = await Promise.allSettled([
          api.listProducts({ page: 1, limit: 500 }),
          api.listBlogs({ page: 1, limit: 500 })
        ])
        
        if (!alive) return

        if (prodRes.status === 'fulfilled') {
          const val = prodRes.value;
          setProducts(Array.isArray(val) ? val : (val?.products || val?.items || []))
        }
        if (blogRes.status === 'fulfilled') {
          const val = blogRes.value;
          setBlogs(Array.isArray(val) ? val : (val?.blogs || val?.items || []))
        }
      } catch (err) {
        console.error('Search load err', err)
      } finally {
        if (alive) setLoading(false)
      }
    }
    loadData()
    return () => { alive = false }
  }, [query])

  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.trim().toLowerCase()

    const pg = STATIC_PAGES[language].filter(p => p.title.toLowerCase().includes(q) || p.snippet.toLowerCase().includes(q))
                           .map(p => ({ ...p, id: `page-${p.link}` }))

    const pr = products.filter(p => {
      const texts = [
        p.title,
        p.name,
        p.slug,
        p.shortDescription,
        p.description,
        p.brand,
        p.category?.name,
        p.category?.slug,
      ].filter(Boolean).map(t => String(t).toLowerCase())

      if (p.tags && Array.isArray(p.tags)) {
        texts.push(...p.tags.map(t => String(t).toLowerCase()))
      }

      return texts.some(t => t.includes(q))
    })
    .map(p => ({
      id: `prod-${p._id}`,
      title: p.title || p.name,
      type: 'Product',
      snippet: p.shortDescription || (p.description ? p.description.substring(0, 100) : ''),
      link: `/shop/${p.category?.slug || 'all'}/${p.slug}`
    }))

    const bl = blogs.filter(b => b.title?.toLowerCase().includes(q) || b.content?.toLowerCase().includes(q))
                    .map(b => ({
                      id: `blog-${b._id}`,
                      title: b.title,
                      type: 'Blog',
                      snippet: b.content?.substring(0, 100),
                      link: `/blog/${b.slug}`
                    }))

    return [...pg, ...pr, ...bl]
  }, [query, products, blogs, language])

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title={t('search.title')}
        backgroundImage={searchHeroBg}
        breadcrumbs={[
          { label: t('nav.home'), to: '/' },
          { label: t('search.title') },
        ]}
      />

      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-12 border-b border-slate-200 pb-8 text-center sm:text-start">
            <h2 className="text-3xl font-bold text-brand-dark">{t('search.resultsFor')}: <span className="text-brand-light">"{query}"</span></h2>
            <p className="mt-4 text-slate-600 font-medium">{language === 'ar' ? `عثرنا على ${results.length} نتيجة.` : `Found ${results.length} total results.`}</p>
          </div>

          {!query.trim() && (
            <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-slate-100">
               <h3 className="text-xl font-bold text-slate-400">
                 {language === 'ar' ? 'يرجى إدخال كلمة بحث' : 'Please enter a search term above.'}
               </h3>
            </div>
          )}

          {query.trim() && loading && (
            <div className="text-center py-12">
               <svg className="animate-spin h-8 w-8 text-brand-light mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
          )}

          {query.trim() && !loading && results.length === 0 && (
            <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-slate-100">
               <h3 className="text-xl font-bold text-slate-700">{t('search.noResults')}: "{query}".</h3>
               <p className="mt-2 text-slate-500">
                 {language === 'ar' ? 'حاول البحث بكلمات مختلفة أو تحقق من الأخطاء الإملائية' : 'Try searching for different keywords or checking for spelling errors.'}
               </p>
            </div>
          )}

          {query.trim() && !loading && results.length > 0 && (
            <div className="grid gap-6">
              {results.map((item) => (
                <div key={item.id} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100 transition hover:shadow-md group">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-dark transition-colors">
                      <Link to={item.link}>{item.title}</Link>
                    </h3>
                    <span className="inline-flex px-3 py-1 bg-brand-light/10 text-brand-dark font-semibold text-xs rounded-full uppercase tracking-wider shrink-0 w-max">
                      {item.type === 'Page' ? (language === 'ar' ? 'صفحة' : 'Page') :
                       item.type === 'Product' ? (language === 'ar' ? 'منتج' : 'Product') :
                       item.type === 'Blog' ? (language === 'ar' ? 'مقال' : 'Blog') :
                       item.type}
                    </span>
                  </div>
                  {item.snippet && (
                    <p className="text-slate-600 text-sm leading-relaxed max-w-2xl line-clamp-3 mb-6">
                      {item.snippet}
                    </p>
                  )}
                  <Link to={item.link} className="inline-flex font-semibold text-brand-light group-hover:text-brand-dark transition-colors items-center gap-2 text-sm">
                    {t('btn.readMore')}
                    {language === 'ar' ? (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    )}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
