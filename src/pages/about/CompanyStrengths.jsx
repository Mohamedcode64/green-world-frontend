import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import companyStrengthsImg from '../../assets/images/About us/COMPANY STRENGTHS.jpg'

const content = {
  ar: {
    heroTitle: 'نقاط قوة Green World – Company Strengths',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'نقاط قوة الشركة',
    bannerText: '"إمكانات عالمية تدعم النمو والاستدامة"',
    introTitle: 'قوة Green World',
    introDesc: '"تم بناء نقاط قوة Green World على مدار أكثر من عقدين من التطور المستمر، مما وفّر منصة مستقرة وموثوقة تمكّن شركاءها من إدارة أعمالهم بطريقة مستدامة وطويلة الأمد."',
    strengths: [
      {
        title: '8 سلاسل منتجات',
        desc: "تضم Green World ثماني سلاسل رئيسية من المنتجات، تشمل:\nسلسلة التوت الأزرق\nمنتجات العناية الصحية\nمنتجات العناية الشخصية\nمنتجات العناية بالبشرة SMILIFE\nمستلزمات العناية بالنوم لأربعة فصول\nمنتجات التورمالين\nأجهزة تنقية المياه\nأجهزة تنقية الهواء",
      },
      {
        title: 'أكثر من 20 شهادة دولية',
        desc: "من مراحل الزراعة والاستخلاص، مرورًا بالإنتاج والفحص، وحتى جميع حلقات سلسلة التوريد، حصلت عمليات Green World على أكثر من 20 اعتمادًا وشهادة دولية عبر السنوات.",
      },
      {
        title: 'التواجد في أكثر من 40 دولة',
        desc: "أنشأت Green World فروعًا لها في أكثر من 40 دولة عبر خمس قارات، مع استمرار التوسع في أسواق جديدة.",
      },
      {
        title: 'أكثر من 2000 مركز توزيع',
        desc: "تدير Green World أكثر من 2000 مركز توزيع في خمس قارات، توفر منتجات عالية الجودة وخدمات متميزة لعدد متزايد من العملاء حول العالم.",
      },
      {
        title: '7 مراكز بحث علمي',
        desc: "تتعاون Green World مع 7 مراكز بحثية دولية، تشمل:\nمركز أبحاث الهندسة الحيوية\nمركز أبحاث الأحياء الدقيقة\nمركز أبحاث السرطان\nمركز أبحاث الإيدز\nمركز أبحاث التغذية\nمركز أبحاث علم الجنس\nمركز أبحاث الطب الصيني التقليدي",
      },
      {
        title: '300 منتج',
        desc: "تُعد منتجات سلسلة التوت الأزرق السلسلة الرائدة، حيث تقود الابتكار في الإنتاج وسلاسل التوريد لما يقارب 300 منتج من منتجات Green World",
      },
    ]
  },
  en: {
    heroTitle: 'Green World Company Strengths',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Company Strengths',
    bannerText: '"Global capabilities supporting growth and sustainability"',
    introTitle: 'The Power of Green World',
    introDesc: '"Green World\'s strengths have been built over two decades of continuous development, providing a stable and reliable platform enabling its partners to manage their businesses sustainably and long-term."',
    strengths: [
      {
        title: '8 Product Series',
        desc: "Green World has eight main product series, including:\nBlueberry Series\nHealth Care Products\nPersonal Care Products\nSMILIFE Skin Care Products\nFour Seasons Sleep Care Products\nTourmaline Products\nWater Purifiers\nAir Purifiers",
      },
      {
        title: '20+ International Certificates',
        desc: "From agriculture and extraction stages, through production and inspection, to all links of the supply chain, Green World's operations have received more than 20 international accreditations and certificates over the years.",
      },
      {
        title: 'Presence in 40+ Countries',
        desc: "Green World has established branches in more than 40 countries across five continents, with continuous expansion into new markets.",
      },
      {
        title: '2000+ Distribution Centers',
        desc: "Green World operates more than 2000 distribution centers across five continents, providing high-quality products and excellent services to a growing number of customers worldwide.",
      },
      {
        title: '7 Scientific Research Centers',
        desc: "Green World cooperates with 7 international research centers, including:\nBioengineering Research Center\nMicrobiology Research Center\nCancer Research Center\nAIDS Research Center\nNutrition Research Center\nSexTech Research Center\nTraditional Chinese Medicine Research Center",
      },
      {
        title: '300 Products',
        desc: "The Blueberry Series products are the leading series, driving innovation in production and supply chains for nearly 300 Green World products.",
      },
    ]
  }
}

export default function CompanyStrengthsAbout() {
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

      {/* Main Intro */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <h3 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {d.introTitle}
              </h3>
              <p className="text-lg leading-relaxed text-slate-700">
                {d.introDesc}
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-3xl shadow-xl lg:order-2">
              <img
                src={companyStrengthsImg}
                alt="Company Strengths"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {d.strengths.map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
              >
                <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-light/10 text-brand-dark">
                  <span className="text-2xl font-bold font-serif whitespace-nowrap">{
                    s.title.match(/\d+/) ? s.title.match(/\d+/)[0] : '+'
                  }</span>
                </div>
                <h4 className="mb-5 text-xl font-bold text-slate-900">{s.title}</h4>
                <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-line">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
