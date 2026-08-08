import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'
import trainingImg from '../../assets/images/Business Images/training.jpg'

const content = {
  ar: {
    heroTitle: 'مركز التدريب – Training Center',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'مركز التدريب',
    bannerText: '"تدريب متكامل لتنمية المهارات وقيادة الأعمال العالمية"',
    title: 'بناء القدرات للتميز المستقبلي',
    intro: '"منذ عام 2014 جعلت جرين وورلد من التعليم والتدريب جزءًا أساسيًا من استراتيجيتها للنمو، فأنشأت مركز تدريب متكامل يركّز على بناء كفاءات شركاء الأعمال. من خلال فرق محاضرين متميّزة، وأكاديمية أعمال عالمية"',
    quote: '"في عام 2014، أدرجت جرين وورلد إنشاء وتطوير نظام التعليم والتدريب ضمن استراتيجيتها لتطوير المؤسسة. وقد لخّصت الدكتورة ديمينغ لي، رئيسة جرين وورلد، هذا التوجّه في خطة تطوير تقول: "اعتبار إنشاء وتطوير نظام التعليم والتدريب محرّكًا لدفع تطوّر السوق، وجعل التعليم والتدريب في خدمة السوق وشركاء الأعمال بشكل كامل.""',
    p1: 'ومن أجل تحويل هذه الخطة إلى واقع، تُسرّع جرين وورلد وتيرة إعداد فريق متميّز من المحاضرين، وإنشاء كلية أعمال دولية، وتعزيز تطوير نظام التعليم عن بُعد، وتنفيذ جولات تدريبية عالمية، بهدف تقديم تدريب منهجي شامل في مجالات متعددة مثل تنمية الذات، ومهارات التسويق، وتطوير أسلوب التفكير، ومهارات القيادة وغيرها.'
  },
  en: {
    heroTitle: 'Training Center',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Training Center',
    bannerText: '"Comprehensive training for skills development and global business leadership"',
    title: 'Building Capabilities for Future Excellence',
    intro: '"Since 2014, Green World has made education and training a core part of its growth strategy, establishing an integrated training center focused on building the competencies of business partners. Through distinguished teams of lecturers and a global business academy"',
    quote: '"In 2014, Green World included the establishment and development of an education and training system in its corporate development strategy. Dr. Deming Li, President of Green World, summarized this direction in a development plan stating: "Considering the establishment and development of an education and training system as an engine to drive market development, and making education and training fully serve the market and business partners.""',
    p1: 'To turn this plan into reality, Green World accelerates the pace of preparing a distinguished team of lecturers, establishing an international business college, enhancing the development of a remote learning system, and implementing global training tours, with the aim of providing comprehensive systematic training in multiple fields such as self-development, marketing skills, mindset development, leadership skills, and others.'
  }
}

export default function TrainingCenter() {
  const { language } = useLanguage()
  const d = content[language] || content['en']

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

      {/* Hero / banner text block */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal text-white sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 space-y-8">
              <h2 className="text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {d.title}
              </h2>
              
              <div className="text-lg leading-relaxed text-slate-700 font-semibold mb-6">
                 {d.intro}
              </div>
              
              <div className="rounded-2xl bg-slate-50 p-6 md:p-8 shadow-sm">
                <p className={`text-lg leading-relaxed text-slate-700 italic pr-4 bg-white p-4 ${language === 'ar' ? 'border-r-4 border-r-brand-light' : 'border-l-4 border-l-brand-light'}`}>
                  {d.quote}
                </p>
                <p className="text-base leading-relaxed text-slate-600 mt-6 pt-6 border-t border-slate-200">
                  {d.p1}
                </p>
              </div>

            </div>

            <div className="order-1 overflow-hidden rounded-2xl shadow-xl lg:order-2">
              <img
                src={trainingImg}
                alt="Training Center"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
