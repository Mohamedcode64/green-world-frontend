import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'

// Icons could be SVG blocks directly inside the components.
function ArrowIcon({ isRtl }) {
  return (
    <svg className={`h-5 w-5 transform transition-transform ${isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1 rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  )
}

const content = {
  ar: {
    heroTitle: 'من نحن - About Us',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsAbout: 'من نحن',
    introText: '"تعرّف على Green World من خلال صفحاتنا التعريفية التي تستعرض الملف التعريفي للشركة، كلمة الرئيسة، المحطات المهمة في مسيرتنا، ثقافة الشركة، المفهوم الصحي، نقاط القوة، القيادات، والشهادات والاعتمادات."',
    quickLinksTitle: 'الروابط السريعة (Quick Links)',
    quickLinks: [
      { label: 'الملف التعريفي (Profile)', to: '/about/company-profile' },
      { label: 'كلمة الرئيسة (President)', to: '/about/president-speech' },
      { label: 'أحداث الشركة (Events)', to: '/about/company-events' },
      { label: 'ثقافة الشركة (Culture)', to: '/about/company-culture' },
      { label: 'المفهوم الصحي (Health)', to: '/about/health-concept' },
      { label: 'نقاط القوة (Strengths)', to: '/about/company-strengths' },
      { label: 'القيادات (Leaders)', to: '/about/leaders' },
      { label: 'الشهادات (Certificates)', to: '/about/honor-certificate' }
    ],
    cards: [
      {
        title: 'الملف التعريفي (Company Profile)',
        text: 'اكتشف الملف التعريفي لشركة Green World، ورحلتها منذ عام 1994، ورؤيتها في تطوير منتجات صحية طبيعية تجمع بين العلم والطبيعة.',
        to: '/about/company-profile'
      },
      {
        title: 'كلمة الرئيسة (President Speech)',
        text: 'اقرأ كلمة رئيسة شركة Green World وتعرّف على الرؤية التي تقود الشركة نحو مستقبل صحي أكثر استدامة.',
        to: '/about/president-speech'
      },
      {
        title: 'أحداث الشركة (Company Events)',
        text: 'استعرض أبرز المحطات والأحداث التاريخية في مسيرة Green World وتوسعها العالمي عبر السنوات.',
        to: '/about/company-events'
      },
      {
        title: 'ثقافة الشركة (Company Culture)',
        text: 'تعرّف على الرؤية المؤسسية، الرسالة، والقيم الأساسية التي تشكّل ثقافة Green World.',
        to: '/about/company-culture'
      },
      {
        title: 'المفهوم الصحي (Health Concept)',
        text: 'اكتشف المفهوم الصحي الذي تتبناه Green World والقائم على: من الطبيعة، أبعد من الطبيعة، والعودة إلى الطبيعة.',
        to: '/about/health-concept'
      },
      {
        title: 'نقاط القوة (Company Strengths)',
        text: 'استعرض نقاط قوة Green World من حيث المنتجات، الشهادات، التوسع العالمي، مراكز البحث، ومراكز التوزيع.',
        to: '/about/company-strengths'
      },
      {
        title: 'القيادات (Leaders)',
        text: 'تعرّف على قيادات Green World ودورهم في بناء التميز والاستدامة والنمو العالمي.',
        to: '/about/leaders'
      },
      {
        title: 'شهادات التكريم (Honor Certificate)',
        text: 'شاهد الشهادات والاعتمادات التي تعكس التزام Green World بأعلى المعايير الدولية في الجودة والسلامة.',
        to: '/about/honor-certificate'
      }
    ],
    discoverMore: 'اكتشف المزيد'
  },
  en: {
    heroTitle: 'About Us',
    breadcrumbsRoot: 'Home',
    breadcrumbsAbout: 'About Us',
    introText: '"Get to know Green World through our introductory pages showcasing the company profile, president\'s speech, milestones, company culture, health concept, strengths, leaders, and certificates."',
    quickLinksTitle: 'Quick Links',
    quickLinks: [
      { label: 'Company Profile', to: '/about/company-profile' },
      { label: 'President Speech', to: '/about/president-speech' },
      { label: 'Company Events', to: '/about/company-events' },
      { label: 'Company Culture', to: '/about/company-culture' },
      { label: 'Health Concept', to: '/about/health-concept' },
      { label: 'Strengths', to: '/about/company-strengths' },
      { label: 'Leaders', to: '/about/leaders' },
      { label: 'Certificates', to: '/about/honor-certificate' }
    ],
    cards: [
      {
        title: 'Company Profile',
        text: 'Discover Green World\'s profile, its journey since 1994, and its vision to develop natural health products combining science and nature.',
        to: '/about/company-profile'
      },
      {
        title: 'President Speech',
        text: 'Read the Green World president\'s speech and learn about the vision driving the company toward a more sustainable healthy future.',
        to: '/about/president-speech'
      },
      {
        title: 'Company Events',
        text: 'Review the most prominent milestones and historical events in Green World\'s journey and its global expansion over the years.',
        to: '/about/company-events'
      },
      {
        title: 'Company Culture',
        text: 'Learn about the corporate vision, mission, and core values that shape Green World\'s culture.',
        to: '/about/company-culture'
      },
      {
        title: 'Health Concept',
        text: 'Discover the health concept adopted by Green World based on: From Nature, Beyond Nature, and Back to Nature.',
        to: '/about/health-concept'
      },
      {
        title: 'Company Strengths',
        text: 'Review Green World\'s strengths in terms of products, certificates, global expansion, research centers, and distribution hubs.',
        to: '/about/company-strengths'
      },
      {
        title: 'Leaders',
        text: 'Meet the leaders of Green World and their role in building excellence, sustainability, and global growth.',
        to: '/about/leaders'
      },
      {
        title: 'Honor Certificate',
        text: 'See the certificates and accreditations reflecting Green World\'s commitment to the highest international standards of quality and safety.',
        to: '/about/honor-certificate'
      }
    ],
    discoverMore: 'Discover More'
  }
}

export default function About() {
  const { language } = useLanguage()
  const d = content[language] || content['en']
  const isRtl = language === 'ar'

  return (
    <div className="bg-white">
      {/* 1. Hero / Banner */}
      <PageHero
        title={d.heroTitle}
        backgroundImage={panerImg}
        breadcrumbs={[
          { label: d.breadcrumbsRoot, to: '/' },
          { label: d.breadcrumbsAbout },
        ]}
      />

      {/* 2. Intro Section */}
      <section className="bg-brand-dark py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-lg leading-relaxed text-slate-200 lg:text-xl font-medium">
            {d.introText}
          </p>
        </div>
      </section>

      {/* 3. Quick Links (Pill / Tab Navigation) */}
      <section className="border-b border-slate-100 bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h3 className="mb-6 text-xl font-bold text-brand-dark text-center">{d.quickLinksTitle}</h3>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {d.quickLinks.map((link, idx) => (
              <Link
                key={idx}
                to={link.to}
                className="whitespace-nowrap rounded-full border border-brand-light/20 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:text-white hover:shadow-md"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Grid / Preview Cards Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {d.cards.map((card, idx) => (
              <Link
                key={idx}
                to={card.to}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-light/10 text-brand-dark transition-colors group-hover:bg-brand-dark group-hover:text-white">
                    <span className="text-xl font-bold font-serif">{idx + 1}</span>
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-slate-900 group-hover:text-brand-dark transition-colors">
                    {card.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600">
                    {card.text}
                  </p>
                </div>
                
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 font-semibold text-brand-light transition-colors group-hover:text-brand-dark">
                  <span className="text-sm">{d.discoverMore}</span>
                  <ArrowIcon isRtl={isRtl} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
