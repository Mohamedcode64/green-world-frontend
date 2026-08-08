import React, { useRef } from 'react'
import { useLanguage } from '../i18n/LanguageContext'

import PageHero from '../components/common/PageHero.jsx'
import ContactLocations from '../components/contact/ContactLocations.jsx'
import ContactFormSection from '../components/contact/ContactFormSection.jsx'

import { contactPageConfig } from '../config/contact.config.js'

export default function Contact() {
  const formRef = useRef(null)
  const { language } = useLanguage()
  const config = contactPageConfig[language] || contactPageConfig['en']

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      <PageHero
        title={config.hero?.title}
        backgroundImage={config.hero?.backgroundImage}
        breadcrumbs={[
          { label: config.hero?.breadcrumb?.homeText, to: '/' },
          { label: config.hero?.breadcrumb?.currentText },
        ]}
      >
        <div className="mt-8 flex justify-center">
          <button
            onClick={scrollToForm}
            className="inline-flex items-center gap-2 rounded-full border border-transparent bg-brand-light px-8 py-4 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-1 hover:bg-brand-dark"
          >
            {language === 'ar' ? 'تواصل معنا الآن' : 'Go to Contact Form'}
          </button>
        </div>
      </PageHero>
      <ContactLocations data={config.locations} />
      <div ref={formRef}>
        <ContactFormSection data={config.formSection} />
      </div>
    </main>
  )
}
