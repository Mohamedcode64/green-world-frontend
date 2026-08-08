import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'
import consumerProtectionImg from '../../assets/images/Business Images/consumer protection.jpg'

const content = {
  ar: {
    heroTitle: 'حماية المستهلك – Consumer Protection',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'حماية المستهلك',
    bannerText: '"منتجات مضمونة، خدمات موثوقة"',
    commitmentTitle: 'التزامنا تجاه المستهلك',
    commitmentIntro: '"في جرين وورلد نضع حقوق المستهلك في المقام الأول؛ لذلك نحرص على تقديم منتجات أصلية مضمونة وخدمات موثوقة بعد البيع، مدعومة بشبكة تضم أكثر من 40 فرعًا حول العالم. من خلال نظام واضح للضمان والاستبدال والاسترجاع،"',
    p1: '"تلتزم جرين وورلد دائمًا بتقديم منتجات وخدمات مُرضية للعملاء، ويستفيد أي عميل يقوم بشراء منتجات جرين وورلد من ضمان استهلاكي مطابق لها. وقد أنشأت جرين وورلد أكثر من 40 فرعًا حول العالم من أجل تقديم خدمات الضمان الاستهلاكي لجميع العملاء والمسوّقين.',
    p2: 'طالما تم شراء منتجات جرين وورلد عبر القنوات الرسمية، يمكن للعملاء استبدال المنتجات أو إرجاعها خلال 30 يومًا من تاريخ الشراء مع إبراز إيصال الشراء، بشرط ألا تكون المنتجات تالفة أو مفتوحة وأن تستوفي شروط الاستبدال أو الاسترجاع. يُرجى الاتصال بخط خدمة عملاء جرين وورلد لمزيد من التفاصيل.',
    p3: 'في حال تجاوزت عملية الشراء مدة 30 يومًا، يُرجى التعامل وفق القوانين الوطنية ذات الصلة.',
    p4: 'يُطبَّق نظام «الضمان الاستهلاكي» المذكور أعلاه فورًا، وتحتفظ جرين وورلد بالحق في التفسير النهائي لأحكامه."'
  },
  en: {
    heroTitle: 'Consumer Protection',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Consumer Protection',
    bannerText: '"Guaranteed products, reliable services"',
    commitmentTitle: 'Our Commitment to the Consumer',
    commitmentIntro: '"At Green World, we put consumer rights first; therefore, we are keen to provide genuine guaranteed products and reliable after-sales services, supported by a network of over 40 branches worldwide. Through a clear warranty, exchange, and return system,"',
    p1: '"Green World is always committed to providing satisfying products and services to customers, and any customer who buys Green World products benefits from a corresponding consumer warranty. Green World has established over 40 branches worldwide to provide consumer warranty services to all customers and marketers.',
    p2: 'As long as Green World products are purchased via official channels, customers can exchange or return products within 30 days of purchase with a receipt, provided the products are undamaged and unopened, and meet the return or exchange conditions. Please contact the Green World customer service line for more details.',
    p3: 'If the purchase period exceeds 30 days, please proceed according to relevant national laws.',
    p4: 'The above "Consumer Warranty" system applies immediately, and Green World reserves the right to final interpretation of its provisions."'
  }
}

export default function ConsumerProtection() {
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

      {/* Hero / banner Text */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal text-white sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            
            <div className="order-2 overflow-hidden rounded-2xl shadow-xl lg:order-1">
              <img
                src={consumerProtectionImg}
                alt="Consumer Protection"
                className="w-full object-cover"
              />
            </div>

            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="mb-8 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
                {d.commitmentTitle}
              </h2>
              
              <div className="text-lg leading-relaxed text-slate-700 font-semibold mb-6">
                 {d.commitmentIntro}
              </div>
              
              <div className={`rounded-2xl bg-slate-50 p-6 md:p-8 ${language === 'ar' ? 'border-l-4 border-l-brand-light' : 'border-r-4 border-r-brand-light'}`}>
                <p className="text-base leading-relaxed text-slate-600 mb-4">
                  {d.p1}
                </p>
                <p className="text-base leading-relaxed text-slate-600 mb-4">
                  {d.p2}
                </p>
                <p className="text-base leading-relaxed text-slate-600 mb-4">
                  {d.p3}
                </p>
                <div className="inline-block mt-4 rounded-xl bg-brand-light/10 text-brand-dark px-6 py-4 font-bold">
                  {d.p4}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
