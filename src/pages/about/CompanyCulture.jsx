import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import companyCultureImage from '../../assets/images/About us/Company Culture.gif'

const content = {
  ar: {
    heroTitle: 'ثقافة الشركة',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'ثقافة الشركة',
    bannerTitle: 'ثقافة الشركة\nقيم مؤسسية تصنع التميز والاستدامة',
    visionTitle: 'الرؤية المؤسسية (Corporate Vision)',
    visionDesc: '"تسعى Green World إلى أن تكون من القوى الرائدة عالميًا، من خلال تقديم مفاهيم مبتكرة ومتقدمة تعتمد على الموارد الطبيعية، بهدف تعزيز صحة الإنسان والارتقاء بجودة حياته."',
    missionTitle: 'الرسالة المؤسسية (Corporate Mission)',
    missionDesc: '"تتمثل رسالة Green World في تطوير وإنتاج منتجات تلبي احتياجات عملائنا، وتسهم في إسعادهم، ودعم صحتهم، وتحسين مستوى رفاهيتهم وجودة حياتهم."',
    valuesTitle: 'القيم الأساسية للشركة (Corporate Core Values)',
    valuesKeys: 'المسؤولية – الالتزام – الاحترافية – الاحترام',
    valuesDesc: '"تشكل هذه القيم الركيزة الأساسية لثقافة Green World المؤسسية، وتمثل الدليل الذي يوجّه عملياتنا اليومية ونهج عملنا، في مسيرتنا نحو الريادة والتميز في قطاع الرعاية الصحية."'
  },
  en: {
    heroTitle: 'Company Culture',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Company Culture',
    bannerTitle: 'Company Culture\nCorporate Values Creating Excellence and Sustainability',
    visionTitle: 'Corporate Vision',
    visionDesc: '"Green World strives to be a leading global force by providing innovative and advanced concepts relying on natural resources, aiming to enhance human health and improve the quality of life."',
    missionTitle: 'Corporate Mission',
    missionDesc: '"Green World\'s mission is to develop and produce products that meet our customers\' needs, contribute to their happiness, support their health, and improve their well-being and quality of life."',
    valuesTitle: 'Corporate Core Values',
    valuesKeys: 'Responsibility – Commitment – Professionalism – Respect',
    valuesDesc: '"These values form the cornerstone of Green World\'s corporate culture, representing the guide that directs our daily operations and business approach in our journey towards leadership and excellence in the healthcare sector."'
  }
}

export default function CompanyCulture() {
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
          <h2 className="text-2xl font-bold leading-normal sm:text-3xl whitespace-pre-line">
            {d.bannerTitle}
          </h2>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
             
             <div className="order-2 flex flex-col gap-8 lg:order-1">
               
               {/* Vision */}
               <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-8">
                 <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold text-brand-dark">
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light/10 text-xl font-bold text-brand-dark">1</div>
                   {d.visionTitle}
                 </h3>
                 <p className="text-lg leading-relaxed text-slate-700">
                   {d.visionDesc}
                 </p>
               </div>

               {/* Mission */}
               <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-8">
                 <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold text-brand-dark">
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light/10 text-xl font-bold text-brand-dark">2</div>
                   {d.missionTitle}
                 </h3>
                 <p className="text-lg leading-relaxed text-slate-700">
                   {d.missionDesc}
                 </p>
               </div>

               {/* Core Values */}
               <div className="rounded-2xl border-l-4 border-l-brand-light bg-brand-dark/5 p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg sm:p-8">
                 <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold text-brand-dark">
                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-light/20 text-xl font-bold text-brand-dark">3</div>
                   {d.valuesTitle}
                 </h3>
                 <p className="mb-6 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 text-center text-xl font-bold leading-relaxed text-brand-dark sm:p-5">
                   {d.valuesKeys}
                 </p>
                 <p className="text-base leading-relaxed text-slate-700">
                   {d.valuesDesc}
                 </p>
               </div>
               
             </div>

             <div className="order-1 overflow-hidden rounded-3xl border border-slate-100 shadow-xl lg:order-2 lg:sticky lg:top-32">
               <img
                 src={companyCultureImage}
                 alt="Company Culture"
                 className="w-full object-contain"
               />
             </div>
          </div>
        </div>
      </section>
    </div>
  )
}
