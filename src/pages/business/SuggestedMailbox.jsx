import React, { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'
import { api } from '../../lib/api.js'

const content = {
  ar: {
    heroTitle: 'البريد المقترح – Suggested Mailbox',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'البريد المقترح',
    bannerText: '"شاركنا اقتراحاتك وآراءك"',
    title: 'دعنا نسمع منك',
    desc: 'إذا كانت لديك اقتراحات أو ملاحظات تود مشاركتها معنا، يرجى ملء النموذج أدناه وسنقوم بالرد عليك في أقرب وقت.',
    successTitle: 'شكراً لك!',
    successDesc: 'تم إرسال اقتراحك بنجاح. سنقوم بمراجعته قريبًا.',
    nameLabel: 'الاسم',
    namePlaceholder: 'أدخل اسمك الكريم',
    telLabel: 'رقم الهاتف',
    telPlaceholder: 'رقم الهاتف الخاص بك',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    contentsLabel: 'الاقتراحات أو الرسالة',
    contentsPlaceholder: 'اكتب رسالتك أو اقتراحك هنا...',
    submitBtn: 'إرسال المقترح'
  },
  en: {
    heroTitle: 'Suggested Mailbox',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Suggested Mailbox',
    bannerText: '"Share your suggestions and opinions with us"',
    title: 'Let us hear from you',
    desc: 'If you have suggestions or comments you would like to share with us, please fill out the form below and we will get back to you as soon as possible.',
    successTitle: 'Thank You!',
    successDesc: 'Your suggestion has been sent successfully. We will review it shortly.',
    nameLabel: 'Name',
    namePlaceholder: 'Enter your name',
    telLabel: 'Phone Number',
    telPlaceholder: 'Your phone number',
    emailLabel: 'Email',
    emailPlaceholder: 'name@example.com',
    contentsLabel: 'Suggestions or Message',
    contentsPlaceholder: 'Write your message or suggestion here...',
    submitBtn: 'Send Suggestion'
  }
}

export default function SuggestedMailbox() {
  const { language } = useLanguage()
  const d = content[language] || content['en']

  const [formData, setFormData] = useState({
    name: '',
    tel: '',
    email: '',
    contents: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await api.createSuggestionMessage({
        name: formData.name || '',
        email: formData.email || '',
        phone: formData.tel || '',
        message: formData.contents || '',
      })

      setSubmitted(true)
      setFormData({ name: '', tel: '', email: '', contents: '' })
      window.setTimeout(() => {
        setSubmitted(false)
      }, 3000)
    } catch (err) {
      setError(err.message || 'Failed to send.')
      setSubmitted(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white">
      <PageHero
        title={d.heroTitle}
        backgroundImage={paanarImg}
        breadcrumbs={[
          { label: d.breadcrumbsRoot, to: '/' },
          { label: d.breadcrumbsBusiness, to: '/business' },
          { label: d.breadcrumbsCurrent },
        ]}
      />

      {/* Hero / Banner text block */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal text-white sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.05)] sm:p-12">
            
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                {d.title}
              </h2>
              <p className="mt-4 text-base text-slate-500">
                {d.desc}
              </p>
            </div>

            {submitted && (
              <div className="mb-8 rounded-2xl bg-green-50 p-6 text-center text-green-800">
                <span className="block text-lg font-bold">{d.successTitle}</span>
                <span className="mt-2 block">{d.successDesc}</span>
              </div>
            )}

            {error ? (
              <div className="mb-8 rounded-2xl bg-red-50 p-6 text-center text-red-700">
                {error}
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">{d.nameLabel} <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] outline-none transition duration-300 focus:border-brand-light focus:bg-white focus:ring-4 focus:ring-brand-light/10"
                    placeholder={d.namePlaceholder}
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="tel" className="text-sm font-semibold text-slate-700">{d.telLabel} <span className="text-red-500">*</span></label>
                  <input
                    type="tel"
                    id="tel"
                    name="tel"
                    required
                    value={formData.tel}
                    onChange={handleChange}
                    className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] outline-none transition duration-300 focus:border-brand-light focus:bg-white focus:ring-4 focus:ring-brand-light/10 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                    placeholder={d.telPlaceholder}
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-slate-700">{d.emailLabel} <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] outline-none transition duration-300 focus:border-brand-light focus:bg-white focus:ring-4 focus:ring-brand-light/10 ${language === 'ar' ? 'text-right' : 'text-left'}`}
                  placeholder={d.emailPlaceholder}
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="contents" className="text-sm font-semibold text-slate-700">{d.contentsLabel} <span className="text-red-500">*</span></label>
                <textarea
                  id="contents"
                  name="contents"
                  required
                  rows="6"
                  value={formData.contents}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] outline-none transition duration-300 focus:border-brand-light focus:bg-white focus:ring-4 focus:ring-brand-light/10 resize-none"
                  placeholder={d.contentsPlaceholder}
                />
              </div>

              <div className={`pt-4 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-brand-dark px-8 py-4 text-[15px] font-bold text-white shadow-lg shadow-brand-dark/20 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-light hover:shadow-xl hover:shadow-brand-light/20 sm:w-auto"
                >
                  {loading ? 'Sending...' : d.submitBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
