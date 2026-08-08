import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import drDemingImage from '../../assets/images/About us/Leaders Dr. Deming Li.gif'

const content = {
  ar: {
    heroTitle: 'كلمة رئيسة شركة Green World',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'كلمة الرئيسة',
    bannerText: '"رؤية تقودها القيم، ورسالة لصحة أفضل"',
    greeting: '"شركاؤنا الأعزاء، وأفراد عائلة Green World الكرام،',
    p1: 'نحن على أعتاب مرحلة جديدة يقودها التقدم العلمي والتكنولوجي، وتتسم بتنامي الوعي العالمي بأهمية الغذاء الصحي الآمن والصديق للبيئة، بالتوازي مع ازدهار صناعة الرعاية الصحية عالميًا. وقد بات المستهلكون اليوم يطالبون بمنتجات صحية تُصنّع من مكونات طبيعية، باستخدام تقنيات معالجة تحافظ على البيئة.',
    p2: 'وانطلاقًا من التزام Green World بقيمها الأساسية «الإنسان أولًا والنزاهة قبل كل شيء»، واتباعها لفلسفتها الصحية «من الطبيعة، أبعد من الطبيعة، والعودة إلى الطبيعة»، يتم تصنيع منتجاتنا اعتمادًا على خلاصات نباتية طبيعية، باستخدام أحدث تقنيات المعالجة المتطورة، ومعدات إنتاج متقدمة، وتحت أنظمة رقابة صارمة في جميع المراحل.',
    p3: 'لم تقتصر ريادة منتجات Green World على السوق الصيني، أحد أكبر الأسواق في العالم، بل حازت أيضًا على قبول واسع وشعبية متزايدة في العديد من دول إفريقيا، وآسيا الوسطى، وجنوب شرق آسيا، وأوروبا. وفي الوقت ذاته، تواصل الشركة جهودها لتوسيع مجموعة منتجاتها وتنويع خدماتها تحت علامتها التجارية.',
    p4: 'وعلى مدار أكثر من عقدين من مسيرة التطور والنمو، شاركت Green World مفاهيمها الصحية ومنتجاتها المتميزة مع عشرات الملايين من العائلات حول العالم، مساهمةً في دعم أنماط حياة أكثر صحة وجودة.',
    p5: 'وكما عهدتمونا دائمًا، سنواصل التزامنا بتطوير صناعة الرعاية الصحية، وتلبية احتياجات الإنسان من التغذية والرعاية الصحية، من خلال نشر فلسفة العناية بالصحة والمفاهيم الصحية القائمة على مبدأ «الموارد الخضراء في خدمة صحة الإنسان»."',
    closing: 'مع خالص التقدير،',
    name: 'د. ديمينغ لي',
    title: 'رئيسة شركة Green World'
  },
  en: {
    heroTitle: 'Message from the President',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'President\'s Message',
    bannerText: '"Value-driven vision, a mission for better health"',
    greeting: '"Dear partners and members of the Green World family,',
    p1: 'We are on the threshold of a new era driven by scientific and technological progress, characterized by growing global awareness of the importance of safe and environmentally friendly health food, in parallel with the flourishing global healthcare industry. Consumers today demand health products manufactured from natural ingredients using processing techniques that preserve the environment.',
    p2: 'Driven by Green World\'s commitment to its core values "People First and Honesty Foremost," and following its health philosophy "From Nature, Beyond Nature, and Back to Nature," our products are manufactured relying on natural plant extracts, using the latest advanced processing technologies, advanced production equipment, and under strict control systems at all stages.',
    p3: 'Green World products\' leadership is not limited to the Chinese market, one of the largest markets in the world, but has also gained wide acceptance and growing popularity in many countries in Africa, Central Asia, Southeast Asia, and Europe. At the same time, the company continues its efforts to expand its product range and diversify its services under its brand.',
    p4: 'Over more than two decades of development and growth, Green World has shared its distinct health concepts and products with tens of millions of families around the world, contributing to supporting healthier and higher quality lifestyles.',
    p5: 'As you have always known us, we will continue our commitment to developing the healthcare industry, and meeting human needs for nutrition and healthcare, by spreading the philosophy of health care and health concepts based on the principle of "Green resources serving human health."',
    closing: 'Sincerely,',
    name: 'Dr. Deming Li',
    title: 'President of Green World Group'
  }
}

export default function PresidentSpeech() {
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

      {/* Banner text */}
      <section className="bg-brand-dark py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Speech Content Section */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-100 bg-white p-8 shadow-xl sm:p-12 relative overflow-hidden">
            {/* Quote marks background */}
            <div className={`absolute -top-6 text-[120px] leading-none text-slate-50 opacity-50 select-none ${language === 'ar' ? '-right-6' : '-left-6'}`}>
              &rdquo;
            </div>
            
            <div className="relative z-10 text-lg leading-relaxed text-slate-700 space-y-6">
              <p className="font-bold text-brand-dark text-xl">
                {d.greeting}
              </p>
              
              <p>{d.p1}</p>
              <p>{d.p2}</p>
              <p>{d.p3}</p>
              <p>{d.p4}</p>
              
              <p className="pb-6">
                {d.p5}
              </p>
            </div>
            
            {/* Footer / Signature */}
            <div className={`mt-8 flex flex-col sm:flex-row items-center gap-6 border-t border-slate-100 pt-8 relative z-10 ${language === 'ar' ? 'sm:text-right' : 'sm:text-left'}`}>
              <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-slate-50 shadow-sm shrink-0">
                <img src={drDemingImage} alt="Dr. Deming Li" className="h-full w-full object-cover" />
              </div>
              <div className="text-center sm:text-right">
                <p className="text-base text-slate-500 mb-1">{d.closing}</p>
                <h4 className="text-xl font-bold text-brand-dark">{d.name}</h4>
                <p className="text-sm font-semibold text-brand-light">{d.title}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
