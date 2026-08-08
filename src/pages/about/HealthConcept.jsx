import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'

const content = {
  ar: {
    heroTitle: 'المفهوم الصحي – Health Concept',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'المفهوم الصحي',
    bannerText: '"نهج صحي مستوحى من الطبيعة ومدعوم بالعلم"',
    overviewText: '"من الطبيعة، أبعد من الطبيعة، والعودة إلى الطبيعة"',
    box1: {
      title: 'من الطبيعة',
      subtitle: '(From Nature)',
      p1: '"تلتزم Green World بالبحث المستمر عن أفضل مصادر الأعشاب الطبيعية لإنتاج منتجات عناية صحية بأعلى مستويات الجودة. وبالاعتماد على قدراتها المتقدمة في البحث والتطوير، تخضع المواد العشبية لدراسات وتطويرات علمية دقيقة، مثل:"',
      list: [
        '🍃 ملك الفواكه – التوت الأزرق،',
        '🍃 ملك الطحالب – السبيرولينا،',
        '🍃 ملك حبوب اللقاح – لقاح الصنوبر،',
        '🍃 ملك الأوراق – أوراق الجنكو بيلوبا.'
      ],
      p2: '"وتُعد هذه المكونات من أثمن الهدايا التي تقدمها لنا الطبيعة الأم."'
    },
    box2: {
      title: 'أبعد من الطبيعة',
      subtitle: '(Beyond Nature)',
      p1: '"تعتمد Green World على أحدث تقنيات المعالجة والاستخلاص المتقدمة للحصول على أنقى وأقوى الخلاصات النباتية. ويتم التخلص من الشوائب وبقايا المواد الخام باستخدام تقنيات استخلاص متطورة، مثل:"',
      list: [
        'الاستخلاص بالموجات الدقيقة،',
        'الاستخلاص بالسوائل فوق الحرجة،',
        'الاستخلاص بالموجات فوق الصوتية،',
        'الاستخلاص شبه الحيوي،',
        'التقطير بالبخار،',
        'الالتقطير الراجع،',
        'والتقطير بالتدفق.'
      ],
      p2: '"وتتميّز المكملات الغذائية من Green World بقدرتها العالية على تحقيق أقصى فاعلية صحية تتجاوز ما توفره الأعشاب في صورتها الطبيعية."'
    },
    box3: {
      title: 'العودة إلى الطبيعة',
      subtitle: '(Back to Nature)',
      p1: '"تشترط Green World على موردي المواد الخام اتباع أساليب حصاد وجمع صديقة للبيئة تراعي التوازن الطبيعي وتحافظ على الموارد البيئية. فبينما تأخذ الشركة من الطبيعة أفضل ما تقدمه لتعزيز صحة الإنسان، فإنها في المقابل تولي حماية الطبيعة الأم أقصى درجات الاهتمام."',
      p2: '"ويجسد هذا التوازن والانسجام بين الإنسان والطبيعة جوهر المفهوم الصحي لشركة Green World، الذي يقوم على مبدأ الانطلاق من الطبيعة والعودة إليها."'
    }
  },
  en: {
    heroTitle: 'Health Concept',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Health Concept',
    bannerText: '"A health approach inspired by nature and backed by science"',
    overviewText: '"From Nature, Beyond Nature, and Back to Nature"',
    box1: {
      title: 'From Nature',
      subtitle: '',
      p1: '"Green World is committed to continuously searching for the best sources of natural herbs to produce health care products of the highest quality. Relying on advanced R&D capabilities, herbal materials undergo rigorous scientific studies and development, such as:"',
      list: [
        '🍃 The King of Fruits – Blueberry',
        '🍃 The King of Algae – Spirulina',
        '🍃 The King of Pollen – Pine Pollen',
        '🍃 The King of Leaves – Ginkgo Biloba'
      ],
      p2: '"These ingredients are considered among the most precious gifts provided by Mother Nature."'
    },
    box2: {
      title: 'Beyond Nature',
      subtitle: '',
      p1: '"Green World relies on the latest advanced processing and extraction technologies to obtain the purest and most potent plant extracts. Impurities and raw material residues are eliminated using state-of-the-art extraction techniques, such as:"',
      list: [
        'Microwave extraction',
        'Supercritical fluid extraction',
        'Ultrasonic extraction',
        'Semi-bionic extraction',
        'Steam distillation',
        'Reflux extraction',
        'Flow extraction'
      ],
      p2: '"Green World dietary supplements are distinguished by their high ability to achieve maximum health efficacy that surpasses what herbs provide in their natural form."'
    },
    box3: {
      title: 'Back to Nature',
      subtitle: '',
      p1: '"Green World requires raw material suppliers to adopt environmentally friendly harvesting and collection methods that respect natural balance and conserve ecological resources. While the company takes the best nature has to offer to promote human health, it places the utmost importance on protecting Mother Nature in return."',
      p2: '"This balance and harmony between man and nature embody the core of Green World\'s health concept, which is based on the principle of starting from nature and returning to it."'
    }
  }
}

export default function HealthConcept() {
  const { language } = useLanguage()
  const d = content[language] || content['en']
  const isRTL = language === 'ar'

  return (
    <div className="bg-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <PageHero
        title={d.heroTitle}
        backgroundImage={panerImg}
        breadcrumbs={[
          { label: d.breadcrumbsRoot, to: '/' },
          { label: d.breadcrumbsPages, to: '#' },
          { label: d.breadcrumbsCurrent },
        ]}
      />

      {/* Banner */}
      <section className="bg-brand-dark py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Main Overview */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-2xl font-bold text-brand-dark leading-relaxed decoration-brand-light decoration-4 underline-offset-8">
            {d.overviewText}
          </p>
        </div>
      </section>

      {/* Structured Sections Grid */}
      <section className="pb-24 pt-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Box 1 */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-brand-light/10 p-8 text-center flex-1">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-dark text-white shadow-xl rotate-[15deg]">
                  <span className="text-3xl font-bold font-serif whitespace-nowrap -rotate-[15deg]">1</span>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-brand-dark">
                  {d.box1.title} {d.box1.subtitle && <><br/><span className="text-lg opacity-80 font-sans">{d.box1.subtitle}</span></>}
                </h3>
              </div>
              <div className="p-8 text-base leading-relaxed text-slate-600 bg-white flex-1 min-h-[300px]">
                <p className="font-medium text-slate-700 mb-4">
                  {d.box1.p1}
                </p>
                <ul className="mb-4 space-y-2 list-none font-semibold text-slate-700 bg-slate-50 p-4 rounded-xl">
                  {d.box1.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <p>
                  {d.box1.p2}
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-xl relative lg:scale-105 z-10">
              <div className="bg-brand-dark p-8 text-center flex-1 text-white">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-white shadow-xl rotate-0">
                  <span className="text-3xl font-bold font-serif whitespace-nowrap rotate-0">2</span>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-white">
                  {d.box2.title} {d.box2.subtitle && <><br/><span className="text-lg opacity-80 font-sans">{d.box2.subtitle}</span></>}
                </h3>
              </div>
              <div className="p-8 text-base leading-relaxed text-slate-600 bg-white flex-1 min-h-[300px]">
                <p className="font-medium text-slate-800 mb-4">
                  {d.box2.p1}
                </p>
                <ul className="mb-4 space-y-1 list-inside list-disc font-semibold text-slate-700 px-2 pb-2">
                  {d.box2.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
                <p className="bg-brand-light/10 p-4 rounded-xl italic font-semibold text-slate-800 border-r-4 border-brand-dark">
                  {d.box2.p2}
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg transition duration-500 hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-brand-light/10 p-8 text-center flex-1">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-200 text-brand-dark shadow-xl -rotate-[15deg]">
                  <span className="text-3xl font-bold font-serif whitespace-nowrap rotate-[15deg]">3</span>
                </div>
                <h3 className="mb-4 text-2xl font-bold text-brand-dark">
                  {d.box3.title} {d.box3.subtitle && <><br/><span className="text-lg opacity-80 font-sans">{d.box3.subtitle}</span></>}
                </h3>
              </div>
              <div className="p-8 text-base leading-relaxed text-slate-600 bg-white flex-1 min-h-[300px]">
                <p className="font-medium text-slate-700 mb-4">
                  {d.box3.p1}
                </p>
                <p className="pt-4 border-t border-slate-100 italic text-brand-dark font-semibold">
                  {d.box3.p2}
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
