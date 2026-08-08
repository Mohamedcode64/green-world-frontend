import React from 'react'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import AboutVideoSection from '../../components/sections/AboutVideoSection.jsx'
import panerImg from '../../assets/images/About us/Paner.gif'
import videoSrc from '../../assets/images/About us/202603261738.mp4'

const content = {
  ar: {
    heroTitle: 'الملف التعريفي لشركة Green World',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsPages: 'الصفحات',
    breadcrumbsCurrent: 'الملف التعريفي للشركة',
    bannerTitle: '"رحلة Green World نحو صحة أفضل منذ عام 1994"',
    bannerSubtitle: '"منذ تأسيسها، التزمت Green World بتطوير منتجات صحية طبيعية تجمع بين العلم والطبيعة، وتخدم ملايين الأشخاص حول العالم"',
    mainIntro: '"تأسست Green World عام 1994 كمجموعة عالمية عابرة للحدود، تعمل في مجالات البحث والتطوير، والإنتاج، وتسويق منتجات العناية الصحية. وانطلاقًا من قيمها الأساسية «الإنسان أولًا والنزاهة قبل كل شيء»، تسعى Green World إلى تحسين صحة الأفراد وأنماط حياتهم من خلال قدراتها المتقدمة في البحث العلمي واعتمادها على أحدث تقنيات الإنتاج المتطورة. وتسترشد الشركة بفلسفتها الصحية المتميزة «من الطبيعة، أبعد من الطبيعة، والعودة إلى الطبيعة»، حيث تلتزم بدمج أنقى وأأمن الخلاصات النباتية الطبيعية لإنتاج منتجات صحية عالية الجودة، إلى جانب نشر مفهوم الصحة المتكاملة والمستدامة حول العالم."',
    leadershipTitle: 'الريادة العلمية والبحثية',
    leadershipP1: '"حققت الدكتورة Deming Li، مؤسسة Green World، تقدمًا بارزًا في الأبحاث المتعلقة باستخدام الخلاصات النباتية في مواجهة مرض السرطان. وخلال دراستها وأعمالها البحثية المتقدمة في الولايات المتحدة الأمريكية، تواصلت مع نخبة من الكفاءات العالمية في مجال البحث والتطوير، ودرست بعمق أحدث التقنيات الرائدة عالميًا ومصادر المواد الخام عالية الجودة."',
    leadershipP2: '"ويقود فريق البحث والتطوير تحت إشرافها خبراء يتمتعون بكفاءة عالية في الطب الصيني التقليدي، والتركيبات الدوائية العشبية الصينية، إلى جانب أحدث علوم التغذية، والطب، والصيدلة. وتعتمد معظم تركيبات منتجات Green World على مزيج فريد يجمع بين الحكمة الصينية القديمة المستمدة من الوصفات الشعبية، وأحدث الإنجازات الغربية في مجال التغذية الحديثة."',
    leadershipP3: '"وقد نالت منتجات Green World ثقة المستهلكين من مختلف الجنسيات والثقافات حول العالم. وعند استخدام المنتجات بشكل متكامل، فإنها تُظهر فوائد صحية شاملة تدعم مختلف أجهزة الجسم، وتتميّز بفعالية عالية في إزالة السموم، وحماية الكبد، ودعم صحة العين، مما يجعلها من المنتجات الرائدة عالميًا في هذا المجال."',
    productsTitle: 'تنوع المنتجات',
    productsSubtitle: '"تضم محفظة Green World ما يقارب 300 منتج متنوع، موزعة على 8 فئات رئيسية تشمل:"',
    productsList: [
      'منتجات العناية الصحية',
      'المنتجات الغذائية',
      'الأجهزة الصحية',
      'منتجات العناية الشخصية',
      'منتجات العناية بالبشرة',
      'منتجات العناية المنزلية',
      'أجهزة وزينة التورمالين',
      'الأسمدة الحيوية العضوية'
    ],
    blueberryTitle: 'سلسلة التوت الأزرق (Blueberry Series)',
    blueberryP1: '"تُعد سلسلة التوت الأزرق من أبرز وأهم خطوط منتجات Green World، لما تتمتع به من تركيبات متقدمة وتقنيات إنتاج حديثة. تعتمد معظم منتجات هذه السلسلة على التوت الأزرق أو مستخلصاته كمكوّن أساسي، مدعومًا بأعشاب ومكونات طبيعية أخرى تُستخدم كغذاء ودواء في آنٍ واحد. وسواء جاءت هذه المنتجات على هيئة مكملات غذائية، أو منتجات غذائية، أو منتجات عناية بالبشرة عالية الجودة، فإن سلسلة التوت الأزرق تستحق مكانتها الرائدة بفضل تركيبتها العلمية الدقيقة، وفعاليتها المثبتة، ومستوى الأمان العالي الذي توفره."',
    qualityTitle: 'الجودة والمعايير العالمية',
    qualityP1: '"تُعد Green World من الشركات الرائدة في قطاع العناية الصحية، حيث كانت سبّاقة في ابتكار معايير “6G” التي تنظم جميع عملياتها، بدءًا من البحث والتطوير، مرورًا بالإنتاج والخدمات، ووصولًا إلى الخدمات اللوجستية وخدمة العملاء. وتواصل الشركة تحديث هذه المعايير وتطبيقها بصرامة تامة."',
    qualityP2: '"كما تلتزم Green World بتطبيق أنظمة تشغيل متوافقة مع المعايير الدولية، وقد حصلت على عدة شهادات واعتمادات عالمية، من بينها:"',
    qualityList: [
      'ترخيص الصحة',
      'شهادة نظام إدارة الجودة ISO 9001:2008',
      'شهادة نظام سلامة الغذاء HACCP'
    ],
    growthTitle: 'الانتشار العالمي والنمو المستدام',
    growthP1: '"يعكس الانتشار العالمي والنمو المستدام لشركة Green World قوة فريق إدارتها الذي يتمتع برؤية واضحة وخبرة ميدانية واسعة. وبقيادة نخبة من القيادات التنفيذية ذات الكفاءة العالية، نجحت الشركة في تعميق وجودها في الأسواق الحالية، والتوسع بقوة في أسواق جديدة. وحتى اليوم، تمكنت Green World من بناء حضور عالمي قوي في إفريقيا، وأوراسيا، وجنوب شرق آسيا، وجنوب آسيا، وأمريكا الشمالية، من خلال أكثر من 40 فرعًا ومكتبًا خارجيًا تقدم الدعم والخدمات لشركائها حول العالم."',
    visionTitle: 'رؤيتنا المستقبلية',
    visionP1: '"تعمل Green World حاليًا على تطوير قواعدها الإنتاجية في ليشوي – نانجينغ، إلى جانب قاعدتها في ميشيغان – الولايات المتحدة الأمريكية، لتكون مراكز متكاملة للبحث والتطوير، والإنتاج، والخدمات اللوجستية، إلى جانب قاعدة الإنتاج في تيانجين. وتهدف Green World إلى بناء شراكات قوية ومستدامة قائمة على الثقة والتكامل بين العملاء، والموزعين، والشركة، وتسعى دائمًا إلى تحقيق معادلة الربح المشترك التي تُمكّن العملاء من الاستفادة، وتدعم نجاح الموزعين، وتضمن النمو المستدام للشركة."'
  },
  en: {
    heroTitle: 'Green World Company Profile',
    breadcrumbsRoot: 'Home',
    breadcrumbsPages: 'Pages',
    breadcrumbsCurrent: 'Company Profile',
    bannerTitle: '"Green World\'s Journey towards better health since 1994"',
    bannerSubtitle: '"Since its establishment, Green World has been committed to developing natural health products that combine science and nature, serving millions of people around the world."',
    mainIntro: '"Green World was founded in 1994 as a transnational group operating in the research, development, production, and marketing of health care products. Driven by its core values of «people-oriented and honesty first», Green World seeks to improve individuals\' health and lifestyles through its advanced capabilities in scientific research and its reliance on the latest cutting-edge production technologies. The company is guided by its distinct health philosophy, «From Nature, Beyond Nature, and Back to Nature», committing to integrating the purest and safest natural plant extracts to produce high-quality health products, as well as spreading the concept of holistic and sustainable health around the world."',
    leadershipTitle: 'Scientific and Research Leadership',
    leadershipP1: '"Dr. Deming Li, founder of Green World, has made outstanding progress in research related to the use of plant extracts against cancer. During her advanced studies and research work in the United States, she engaged with top global talents in research and development, and deeply studied the latest world-leading technologies and sources of high-quality raw materials."',
    leadershipP2: '"Under her supervision, the research and development team is led by highly qualified experts in traditional Chinese medicine and Chinese herbal pharmaceutical formulations, along with the latest nutritional science, medicine, and pharmacy. Most Green World product formulations rely on a unique combination of ancient Chinese wisdom derived from folk prescriptions, and the latest Western achievements in modern nutrition."',
    leadershipP3: '"Green World products have gained the trust of consumers from various nationalities and cultures around the world. When used comprehensively, they show comprehensive health benefits supporting various body systems, and are highly effective in detoxification, liver protection, and eye health support, making them some of the world-leading products in this field."',
    productsTitle: 'Product Diversity',
    productsSubtitle: '"Green World\'s portfolio includes nearly 300 diverse products, distributed across 8 main categories, including:"',
    productsList: [
      'Health Care Products',
      'Food Products',
      'Health Devices',
      'Personal Care Products',
      'Skin Care Products',
      'Home Care Products',
      'Tourmaline Devices and Accessories',
      'Organic Bio-fertilizers'
    ],
    blueberryTitle: 'Blueberry Series',
    blueberryP1: '"The Blueberry Series is one of the most prominent and important product lines of Green World, due to its advanced formulations and modern production technologies. Most products in this series rely on blueberries or their extracts as a primary ingredient, supported by other natural herbs and components used as both food and medicine. Whether as dietary supplements, food products, or high-quality skin care products, the Blueberry Series deserves its leading position thanks to its precise scientific formulation, proven effectiveness, and the high level of safety it provides."',
    qualityTitle: 'Quality and International Standards',
    qualityP1: '"Green World is a leading company in the health care sector, pioneering the “6G” standards that regulate all its operations, starting from research and development, through production and services, to logistics and customer service. The company continues to update these standards and apply them strictly."',
    qualityP2: '"Green World is also committed to implementing operating systems compatible with international standards, and has obtained several international certificates and accreditations, including:"',
    qualityList: [
      'Health License',
      'ISO 9001:2008 Quality Management System Certificate',
      'HACCP Food Safety System Certificate'
    ],
    growthTitle: 'Global Expansion and Sustainable Growth',
    growthP1: '"Green World\'s global expansion and sustainable growth reflect the strength of its management team, which possesses a clear vision and extensive field experience. Led by an elite group of highly competent executive leaders, the company has succeeded in deepening its presence in existing markets and expanding strongly into new ones. To date, Green World has established a strong global presence in Africa, Eurasia, Southeast Asia, South Asia, and North America, through more than 40 overseas branches and offices providing support and services to its partners worldwide."',
    visionTitle: 'Our Future Vision',
    visionP1: '"Green World is currently developing its production bases in Lishui - Nanjing, alongside its base in Michigan - USA, to serve as integrated centers for research, development, production, and logistics, as well as its production base in Tianjin. Green World aims to build strong, sustainable partnerships based on trust and integration among customers, distributors, and the company, always striving to achieve a win-win equation that enables customers to benefit, supports distributors\' success, and ensures the sustainable growth of the company."'
  }
}

export default function CompanyProfile() {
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

      {/* Hero / banner Text */}
      <section className="bg-brand-dark py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="mb-4 text-2xl font-bold leading-normal sm:text-3xl">
            {d.bannerTitle}
          </h2>
          <p className="text-lg leading-relaxed text-slate-200">
            {d.bannerSubtitle}
          </p>
        </div>
      </section>

      {/* Main Intro */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-lg leading-relaxed text-slate-700">
            {d.mainIntro}
          </p>
        </div>
      </section>

      {/* Structured Sections */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="order-2 lg:order-1 space-y-6">
              <h3 className="text-2xl font-bold text-brand-dark sm:text-3xl">{d.leadershipTitle}</h3>
              <div className="text-base leading-relaxed text-slate-600 space-y-4">
                <p>{d.leadershipP1}</p>
                <p>{d.leadershipP2}</p>
                <p>{d.leadershipP3}</p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl border-l-4 border-l-brand-light bg-white p-6 md:p-8 shadow-sm">
                <h4 className="mb-4 text-xl font-bold text-slate-900">{d.productsTitle}</h4>
                <p className="mb-4 text-base text-slate-600">
                  {d.productsSubtitle}
                </p>
                <ul className="grid grid-cols-2 gap-2 text-base font-semibold text-slate-700">
                  {d.productsList.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <AboutVideoSection videoSrc={videoSrc} />

      {/* Additional Details Sections */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-16 grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h3 className="mb-6 text-2xl font-bold text-brand-dark sm:text-3xl">{d.blueberryTitle}</h3>
              <p className="text-base leading-relaxed text-slate-600">
                {d.blueberryP1}
              </p>
            </div>
            <div>
              <h3 className="mb-6 text-2xl font-bold text-brand-dark sm:text-3xl">{d.qualityTitle}</h3>
              <p className="mb-4 text-base leading-relaxed text-slate-600">
                {d.qualityP1}
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                {d.qualityP2}
              </p>
              <ul className="mt-4 list-inside list-disc text-base font-medium text-slate-700 space-y-1">
                {d.qualityList.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="rounded-2xl bg-brand-dark/5 p-8">
              <h3 className="mb-4 text-xl font-bold text-slate-900">{d.growthTitle}</h3>
              <p className="text-base leading-relaxed text-slate-700">
                {d.growthP1}
              </p>
            </div>
            <div className="rounded-2xl bg-brand-dark/5 p-8">
              <h3 className="mb-4 text-xl font-bold text-slate-900">{d.visionTitle}</h3>
              <p className="text-base leading-relaxed text-slate-700">
                {d.visionP1}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
