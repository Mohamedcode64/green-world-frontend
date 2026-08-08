import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'
import companyStrengthsImg from '../../assets/images/Business Images/company strengths.jpg'

const content = {
  ar: {
    heroTitle: 'نقاط قوة الشركة – Company Strengths',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'نقاط قوة الشركة',
    bannerText: 'ما تحققه من خلال أعمال Green World\nصحة أفضل، فرص أكبر، وحياة مليئة بالإنجازات',
    title: 'تميزٌ لا يضاهى في صناعة الصحة',
    intro: '"في جرين وورلد، قوتنا مش بس في تنوّع وجودة منتجاتنا العشبية، لكن كمان في خدمة عملاء منظمة، وفِرق تدريب محترفة، وبراند موثوق حاضر في حياة الناس كل يوم. بدعم من أبحاث علمية قوية، وتكنولوجيا معتمدة دوليًا زي FDA وHACCP وISO9001، بنقدّم منتجات آمنة وفعّالة مبنية على مفهوم صحي واضح: من الطبيعة، وراجعين للطبيعة، وبنحط مصلحة العميل وجودة المنتج في المقام الأول."',
    strengthsTitle: 'ميزاتنا التنافسية',
    strengths: [
      {
        title: 'القوة في المنتجات',
        desc: "بوصفها في طليعة البحث والتطوير والتقنيات، تلتزم جرين وورلد باختيار أفضل وأنقى الأعشاب من جميع أنحاء العالم، وبالعمل على تطوير منتجات متمايزة ومتنوّعة، من أجل تلبية احتياجات مختلف جوانب حياة الناس.",
      },
      {
        title: 'القوة في الخدمات',
        desc: "تمتلك جرين وورلد نظام خدمات متكاملًا ومتطورًا، مُصمَّمًا بعناية، وسير عمل فعّال يتكوّن من أكثر من 40 فرعًا، إضافة إلى فِرق خدمة احترافية وفِرق تدريب متخصّصة.",
      },
      {
        title: 'القوة في العلامة التجارية',
        desc: "بفضل صورتها العلامية التي تجسّد مفاهيم 'الخُضرة، والاحترافية، والأمان، والصحة، والعالمية'، أصبحت جرين وورلد علامة موثوقة مدى الحياة لمستهلكيها حول العالم، وأضحت منتجات جرين وورلد جزءًا أساسيًا من حياتهم اليومية.",
      },
      {
        title: 'القوة في المفاهيم',
        desc: "من خلال التمسّك بقيمها الجوهرية وهي: 'الإنسان أولًا والصدق أساسًا؛ والعميل في المقام الأول والجودة قبل كل شيء'، إلى جانب مفهومها الصحي 'من الطبيعة، ما هو أبعد من الطبيعة، والعودة إلى الطبيعة'، تسعى جرين وورلد إلى ترسيخ موقعها الريادي في ابتكار وتطبيق مفاهيم أساليب العناية بالصحة.",
      },
      {
        title: 'القوة في البحث العلمي',
        desc: "تتمتّع الدكتورة ديمينغ لي، رئيسة جرين وورلد، بخبرات واسعة في الدراسات البيولوجية وإنجازات بحثية متميزة، مما أكسبها مكانة أكاديمية بارزة وشهرة واسعة في الأوساط العلمية البيولوجية على المستوى الدولي. ومن خلال بناء وقيادة فريق بحث وتطوير قوي يضم نخبة من الخبراء من مختلف أنحاء العالم، أسّست مركزًا للبحث والتطوير مزوّدًا بمعدّات متقدّمة يضمن الحفاظ على الريادة العلمية لمنتجات جرين وورلد.",
      },
      {
        title: 'القوة في التكنولوجيا',
        desc: "جرين وورلد مسجَّلة لدى هيئة الغذاء والدواء الأمريكية (FDA)، وحاصلة على شهادات HACCP وISO9001. وتعتمد الشركة أحدث التقنيات العلمية العالمية في الوقت المناسب، وتلتزم بسلسلة من المعايير الدولية لضمان احتفاظها بموقعها.",
      },
    ]
  },
  en: {
    heroTitle: 'Company Strengths',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Company Strengths',
    bannerText: 'What you achieve through Green World business\nBetter health, greater opportunities, and a life full of achievements',
    title: 'Unrivaled Excellence in the Health Industry',
    intro: '"At Green World, our strength is not only in the variety and quality of our herbal products, but also in organized customer service, professional training teams, and a reliable brand present in people\'s lives every day. Supported by strong scientific research and internationally certified technology like FDA, HACCP, and ISO9001, we offer safe and effective products built on a clear health concept: From nature, returning to nature, placing the customer’s interest and product quality first."',
    strengthsTitle: 'Our Competitive Advantages',
    strengths: [
      {
        title: 'Strength in Products',
        desc: 'Being at the forefront of R&D and technologies, Green World is committed to selecting the best and purest herbs from around the world, and developing distinguished and diverse products to meet the needs of various aspects of people\'s lives.',
      },
      {
        title: 'Strength in Services',
        desc: 'Green World has an integrated and sophisticated service system, carefully designed, with an efficient workflow consisting of more than 40 branches, in addition to professional service teams and specialized training teams.',
      },
      {
        title: 'Strength in Brand',
        desc: 'Thanks to its brand image that embodies the concepts of \'Greenness, Professionalism, Safety, Health, and Globalization\', Green World has become a lifelong trusted brand for its consumers around the world, and Green World products have become an essential part of their daily lives.',
      },
      {
        title: 'Strength in Concepts',
        desc: 'By adhering to its core values: \'People first and honesty foremost; customer first and quality before everything\', along with its health concept \'From nature, beyond nature, and back to nature\', Green World seeks to consolidate its leading position in innovating and applying health care concepts.',
      },
      {
        title: 'Strength in Scientific Research',
        desc: 'Dr. Deming Li, President of Green World, has extensive experience in biological studies and distinguished research achievements, which earned her a prominent academic position and wide fame in international biological scientific circles. By building and leading a strong research and development team that includes top experts from around the world, she established an R&D center equipped with advanced equipment that ensures maintaining the scientific leadership of Green World products.',
      },
      {
        title: 'Strength in Technology',
        desc: 'Green World is registered with the US Food and Drug Administration (FDA), and holds HACCP and ISO9001 certificates. The company adopts the latest global scientific technologies in a timely manner, and adheres to a series of international standards to ensure maintaining its position.',
      },
    ]
  }
}

export default function CompanyStrengths() {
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

      {/* Hero / banner Text Block */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-xl font-bold leading-normal text-white sm:text-2xl whitespace-pre-line">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Intro section with Feature Image */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1">
              <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {d.title}
              </h2>
              <p className="text-lg leading-relaxed text-slate-600">
                {d.intro}
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-2xl shadow-xl lg:order-2">
              <img
                src={companyStrengthsImg}
                alt="Company Strengths"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values / Feature Grid Section */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-brand-dark">
              {d.strengthsTitle}
            </h2>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {d.strengths.map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light/10 text-brand-dark">
                  <span className="text-xl font-bold">{idx + 1}</span>
                </div>
                <h3 className="mb-5 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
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
