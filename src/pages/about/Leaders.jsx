import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import drDemingImage from '../../assets/images/About us/Leaders Dr. Deming Li.gif'
import drDavidImage from '../../assets/images/About us/Leaders Mr. David L. Zhang.jpg'
import drYanguoImage from '../../assets/images/About us/Leaders Mr. Yanguo Chen.jpg'

const content = {
  ar: {
    heroTitle: 'قيادات Green World',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'قيادات الشركة',
    bannerText: '"عقول قيادية تصنع التميز والاستدامة"',
    leaders: [
      {
        name: 'الدكتورة ديمينغ لي (Dr. Deming Li)',
        title: 'رئيسة شركة Green World',
        image: drDemingImage,
        details: [
          'دكتوراه في علم الأحياء من جامعة كورنيل – الولايات المتحدة الأمريكية',
          'زمالة ما بعد الدكتوراه من جامعة ويسكونسن – الولايات المتحدة الأمريكية',
          'حاصلة على العديد من جوائز التقدم التكنولوجي على مستوى المقاطعات، ومسجلة لعدد كبير من براءات الاختراع الوطنية',
          'عالِمة شابة في مقاطعة جيانغسو',
          'نائبة رئيس مجلس جمعية الصحة في تيانجين',
          'أستاذة زائرة في جامعة نانجينغ الزراعية',
          'نائبة مدير معهد الزراعة العضوية والأغذية العضوية – جامعة نانجينغ الزراعية',
          'تشغل حاليًا منصب رئيسة شركة Green World'
        ]
      },
      {
        name: 'السيد ديفيد إل. تشانغ (Mr. David L. Zhang)',
        title: 'نائب رئيس شركة Green World – رئيس منطقة إفريقيا',
        image: drDavidImage,
        details: [
          'حاصل على درجة الماجستير في إدارة الأعمال (MBA)',
          'انضم إلى Green World عام 2006، وأسهم في بناء فريق إداري متميز',
          'تحت قيادته، نجحت Green World في تطوير الأسواق في 22 دولة ومنطقة في إفريقيا، مما أرسى أساسًا قويًا لنمو الشركة في القارة الإفريقية'
        ]
      },
      {
        name: 'السيد يانغو تشن (Mr. Yanguo Chen)',
        title: 'نائب رئيس شركة Green World – رئيس منطقة أوراسيا',
        image: drYanguoImage,
        details: [
          'حاصل على درجة البكالوريوس، ومدير محترف',
          'بدأ مسيرته في مجال إدارة التسويق عام 1999، ويتمتع بخبرة واسعة في إدارة الشركات الدولية',
          'انضم إلى Green World عام 2010، وقاد توسع الشركة السريع في أكثر من 10 دول ومناطق في إقليم أوراسيا',
          'قدّم إسهامات بارزة في تطوير أعمال Green World في منطقة أوراسيا'
        ]
      }
    ]
  },
  en: {
    heroTitle: 'Green World Leaders',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Company Leaders',
    bannerText: '"Leadership minds creating excellence and sustainability"',
    leaders: [
      {
        name: 'Dr. Deming Li',
        title: 'President of Green World Group',
        image: drDemingImage,
        details: [
          'Ph.D. in Biology from Cornell University, USA',
          'Post-doctoral fellowship from University of Wisconsin, USA',
          'Winner of several provincial scientific and technological progress awards, and records a large number of national patents',
          'A young scientist in Jiangsu Province',
          'Vice Chairman of Tianjin Health Association',
          'Visiting Professor at Nanjing Agricultural University',
          'Deputy Director of the Institute of Organic Agriculture and Organic Foods - Nanjing Agricultural University',
          'Currently serves as the President of Green World Group'
        ]
      },
      {
        name: 'Mr. David L. Zhang',
        title: 'Vice President of Green World Group – President of Africa Region',
        image: drDavidImage,
        details: [
          'Holds a Master of Business Administration (MBA)',
          'Joined Green World in 2006, and contributed to building an outstanding management team',
          'Under his leadership, Green World successfully developed markets in 22 African countries and regions, laying a solid foundation for the company\'s growth in the African continent'
        ]
      },
      {
        name: 'Mr. Yanguo Chen',
        title: 'Vice President of Green World Group – President of Eurasia Region',
        image: drYanguoImage,
        details: [
          'Holds a Bachelor\'s degree, professional manager',
          'Started his marketing management career in 1999, possessing extensive experience in international business management',
          'Joined Green World in 2010, and led the company\'s rapid expansion in over 10 countries and regions in Eurasia',
          'Made outstanding contributions to the development of Green World\'s business in the Eurasia region'
        ]
      }
    ]
  }
}

export default function Leaders() {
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

      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="space-y-16">
            {d.leaders.map((leader, index) => (
              <div key={index} className="overflow-hidden rounded-3xl bg-white shadow-xl transition-all hover:shadow-2xl">
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-4 bg-slate-100 flex items-center justify-center p-8">
                    <div className="mx-auto w-64 h-64 overflow-hidden rounded-full border-4 border-white shadow-xl bg-white flex items-center justify-center relative">
                      <img src={leader.image} alt={leader.name} className="object-cover w-full h-full" />
                    </div>
                  </div>
                  <div className="lg:col-span-8 p-8 lg:p-12 flex flex-col justify-center">
                    <h3 className="text-3xl font-bold text-brand-dark mb-2">{leader.name}</h3>
                    <h4 className="text-xl font-semibold text-brand-light mb-8 pb-4 border-b border-slate-100 block">{leader.title}</h4>
                    <ul className="space-y-4">
                      {leader.details.map((detail, idx) => (
                        <li key={idx} className="flex gap-4 items-start text-base lg:text-lg text-slate-700 font-medium">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light/10 text-brand-dark mt-0.5">
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
