import React, { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'

// Standardized imports for the honor images based on exactly what was listed
import honor1 from '../../assets/images/About us/Honor1.jpg'
import honor2 from '../../assets/images/About us/Honor2.jpg'
import honor3 from '../../assets/images/About us/Honor3.jpg'
import honor4 from '../../assets/images/About us/Honor4.jpg'
import honor5 from '../../assets/images/About us/Honor5.jpg'
import honor6 from '../../assets/images/About us/Honor6.jpg'
import honor7 from '../../assets/images/About us/Honor7.jpg'
import honor8 from '../../assets/images/About us/Honor8.jpg'
import honor9 from '../../assets/images/About us/Honor9.jpg'
import honor10 from '../../assets/images/About us/Honor10.jpg'
import honor11 from '../../assets/images/About us/Honor11.jpg'
import honor12 from '../../assets/images/About us/Honor12.jpg'
import honor13 from '../../assets/images/About us/Honor13.jpg'

const HONORS = [
  { img: honor1, category: 'International' },
  { img: honor2, category: 'National' },
  { img: honor3, category: 'Municipal' },
  { img: honor4, category: 'International' },
  { img: honor5, category: 'National' },
  { img: honor6, category: 'Municipal' },
  { img: honor7, category: 'International' },
  { img: honor8, category: 'National' },
  { img: honor9, category: 'Municipal' },
  { img: honor10, category: 'International' },
  { img: honor11, category: 'National' },
  { img: honor12, category: 'Municipal' },
  { img: honor13, category: 'International' }
]

const content = {
  ar: {
    heroTitle: 'شهادات التكريم والاعتماد',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'شهادات التكريم',
    bannerText: 'الشهادات والاعتمادات\nجودة معتمدة وفق أعلى المعايير الدولية',
    tabs: {
      All: 'الكل',
      International: 'شهادات دولية',
      National: 'شهادات وطنية',
      Municipal: 'شهادات محلية'
    }
  },
  en: {
    heroTitle: 'Honor & Accredition Certificates',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Honor Certificates',
    bannerText: 'Certificates and Accreditations\nQuality certified to the highest international standards',
    tabs: {
      All: 'All',
      International: 'International',
      National: 'National',
      Municipal: 'Municipal'
    }
  }
}

export default function HonorCertificate() {
  const [activeTab, setActiveTab] = useState('All')
  const { language } = useLanguage()
  const d = content[language] || content['en']

  const tabs = ['All', 'International', 'National', 'Municipal']

  const filteredHonors = activeTab === 'All' ? HONORS : HONORS.filter(h => h.category === activeTab)

  return (
    <div className="bg-white">
      <PageHero
        title={d.heroTitle}
        backgroundImage={panerImg}
        breadcrumbs={[
          { label: d.breadcrumbsRoot, to: '/' },
          { label: d.breadcrumbsPages, to: '#' },
          { label: d.breadcrumbsCurrent },
        ]}
      />

      <section className="bg-brand-dark py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal sm:text-3xl whitespace-pre-line">
            {d.bannerText}
          </h2>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">

          {/* Tabs */}
          <div className="mb-12 flex flex-wrap justify-center gap-4">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-full text-sm sm:text-base font-bold transition-all duration-300 ${activeTab === tab
                    ? 'bg-brand-dark text-white shadow-lg'
                    : 'bg-slate-100 text-slate-600 hover:bg-brand-light/20 hover:text-brand-dark'
                  }`}
              >
                {d.tabs[tab]}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredHonors.map((honor, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-100 p-2 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl bg-slate-50 relative">
                  <img
                    src={honor.img}
                    alt={`Honor Certificate ${idx + 1}`}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-brand-dark/0 transition-colors duration-500 group-hover:bg-brand-dark/10"></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  )
}
