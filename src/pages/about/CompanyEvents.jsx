import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import companyEventsImage from '../../assets/images/About us/Company Events.gif'

const content = {
  ar: {
    heroTitle: 'محطات وأحداث الشركة',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'أحداث الشركة',
    bannerText: '"محطات بارزة في مسيرة Green World"',
    expansionSubtitle: 'سنوات التوسع والابتكار المستمر',
    timeline: [
      { year: '2013', locations: ['المنطقة الإفريقية: افتتاح فرع موزمبيق', 'أمريكا الشمالية: افتتاح فرع بربادوس'] },
      { year: '2012', locations: ['المنطقة الإفريقية: افتتاح فرع أنغولا', 'المنطقة الإفريقية: افتتاح فرع زامبيا'] },
      { year: '2011', locations: ['أمريكا الشمالية: افتتاح فرع كندا', 'المنطقة الإفريقية: افتتاح فرع زيمبابوي', 'جنوب شرق آسيا: افتتاح فرع تايلاند'] },
      { year: '2010', locations: [
        'المنطقة الإفريقية: افتتاح فرع تنزانيا', 'المنطقة الإفريقية: افتتاح فرع أوغندا', 'المنطقة الإفريقية: افتتاح فرع رواندا', 
        'المنطقة الإفريقية: افتتاح فرع جنوب أفريقيا – إيست لندن', 'المنطقة الإفريقية: افتتاح فرع نيجيريا – كانو', 
        'منطقة أوراسيا: افتتاح فرع سلوفاكيا', 'منطقة أوراسيا: افتتاح فرع مولدوفا', 'منطقة أوراسيا: افتتاح فرع روسيا', 
        'منطقة أوراسيا: افتتاح فرع طاجيكستان', 'جنوب آسيا: افتتاح فرع باكستان – روالبندي', 'جنوب آسيا: افتتاح فرع باكستان – لاهور'
      ]},
      { year: '2009', locations: ['المنطقة الإفريقية: افتتاح فرع الكونغو – برازافيل', 'المنطقة الإفريقية: افتتاح فرع نيجيريا – كالابار', 'منطقة أوراسيا: افتتاح فرع أوكرانيا'] },
      { year: '2008', locations: ['المنطقة الإفريقية: افتتاح فرع نيجيريا – لاغوس', 'المنطقة الإفريقية: افتتاح فرع نيجيريا – أبوجا'] },
      { year: '2007', locations: ['المنطقة الإفريقية: افتتاح فرع ناميبيا', 'المنطقة الإفريقية: افتتاح فرع كينيا', 'المنطقة الإفريقية: افتتاح فرع جنوب أفريقيا – ديربان'] },
      { year: '2006', locations: ['المنطقة الإفريقية: افتتاح فرع جنوب أفريقيا – جوهانسبرغ', 'المنطقة الإفريقية: افتتاح فرع غانا', 'المنطقة الإفريقية: افتتاح فرع كوت ديفوار', 'المنطقة الإفريقية: افتتاح فرع الكاميرون', 'المنطقة الإفريقية: افتتاح فرع الكونغو – كينشاسا'] },
      { year: '2003', locations: ['منطقة أوراسيا: افتتاح فرع كازاخستان'] },
      { year: '1997', locations: ['جنوب شرق آسيا: افتتاح فرع إندونيسيا'] },
      { year: '1994', locations: ['تأسيس شركة World (Tianjin) Nutrition & Health Food Co., Ltd.', 'تأسيس شركة Green World'] },
    ]
  },
  en: {
    heroTitle: 'Company Milestones & Events',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Company Events',
    bannerText: '"Prominent Milestones in Green World\'s Journey"',
    expansionSubtitle: 'Years of continuous expansion and innovation',
    timeline: [
      { year: '2013', locations: ['African Region: Opening of Mozambique Branch', 'North America: Opening of Barbados Branch'] },
      { year: '2012', locations: ['African Region: Opening of Angola Branch', 'African Region: Opening of Zambia Branch'] },
      { year: '2011', locations: ['North America: Opening of Canada Branch', 'African Region: Opening of Zimbabwe Branch', 'Southeast Asia: Opening of Thailand Branch'] },
      { year: '2010', locations: [
        'African Region: Opening of Tanzania Branch', 'African Region: Opening of Uganda Branch', 'African Region: Opening of Rwanda Branch', 
        'African Region: Opening of South Africa - East London Branch', 'African Region: Opening of Nigeria - Kano Branch', 
        'Eurasia Region: Opening of Slovakia Branch', 'Eurasia Region: Opening of Moldova Branch', 'Eurasia Region: Opening of Russia Branch', 
        'Eurasia Region: Opening of Tajikistan Branch', 'South Asia: Opening of Pakistan - Rawalpindi Branch', 'South Asia: Opening of Pakistan - Lahore Branch'
      ]},
      { year: '2009', locations: ['African Region: Opening of Congo - Brazzaville Branch', 'African Region: Opening of Nigeria - Calabar Branch', 'Eurasia Region: Opening of Ukraine Branch'] },
      { year: '2008', locations: ['African Region: Opening of Nigeria - Lagos Branch', 'African Region: Opening of Nigeria - Abuja Branch'] },
      { year: '2007', locations: ['African Region: Opening of Namibia Branch', 'African Region: Opening of Kenya Branch', 'African Region: Opening of South Africa - Durban Branch'] },
      { year: '2006', locations: ['African Region: Opening of South Africa - Johannesburg Branch', 'African Region: Opening of Ghana Branch', 'African Region: Opening of Cote d\'Ivoire Branch', 'African Region: Opening of Cameroon Branch', 'African Region: Opening of Congo - Kinshasa Branch'] },
      { year: '2003', locations: ['Eurasia Region: Opening of Kazakhstan Branch'] },
      { year: '1997', locations: ['Southeast Asia: Opening of Indonesia Branch'] },
      { year: '1994', locations: ['Establishment of World (Tianjin) Nutrition & Health Food Co., Ltd.', 'Establishment of Green World'] },
    ]
  }
}

export default function CompanyEvents() {
  const { language } = useLanguage()
  const d = content[language] || content['en']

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
          <h2 className="text-2xl font-bold leading-normal sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5 relative order-2 lg:order-1">
               <div className="sticky top-28 overflow-hidden rounded-3xl shadow-xl border border-slate-100">
                  <img src={companyEventsImage} alt="Company Events" className="w-full object-cover" />
               </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="mb-12 rounded-2xl bg-brand-light/10 p-6 flex flex-wrap gap-3 max-w-xl text-brand-dark font-bold justify-center opacity-70">
                 {['2023','2022','2021','2020','2019','2018','2017','2016','2015','2014'].map(y => (
                    <span key={y} className="px-3 py-1 bg-white rounded-md shadow-sm">{y}</span>
                 ))}
                 <p className="w-full text-center text-sm font-medium opacity-80 mt-2">{d.expansionSubtitle}</p>
              </div>

              <div className={`relative border-brand-light/30 space-y-12 ${language === 'ar' ? 'border-r-2 pr-8' : 'border-l-2 pl-8'}`}>
                {d.timeline.map((event, index) => (
                  <div key={index} className="relative transition duration-300 hover:-translate-y-1">
                    <span className={`absolute top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white border-4 border-brand-light shadow-sm ${language === 'ar' ? '-right-[43px]' : '-left-[43px]'}`} />
                    <h3 className="mb-3 text-2xl font-bold text-brand-dark">{event.year}</h3>
                    <ul className="space-y-2">
                      {event.locations.map((loc, i) => (
                        <li key={i} className="flex items-start gap-2 text-base text-slate-700 font-medium bg-slate-50 p-3 rounded-lg border border-slate-100">
                          <span className="mt-1 h-2 w-2 rounded-full bg-brand-light/50 shrink-0"></span>
                          <span>{loc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
