import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'

const content = {
  ar: {
    heroTitle: 'نموذج العمل التجاري – Business Model',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'نموذج العمل التجاري',
    bannerText: '"شريكك نحو نمط حياة أكثر صحة وازدهاراً"',
    
    // SECTION 1
    section1Title: 'نقاط قوة الشركة',
    section1Desc: '"1-في جرين وورلد، قوتنا مش بس في تنوّع وجودة منتجاتنا العشبية، لكن كمان في خدمة عملاء منظمة، وفِرق تدريب محترفة، وبراند موثوق حاضر في حياة الناس كل يوم. بدعم من أبحاث علمية قوية، وتكنولوجيا معتمدة دوليًا زي FDA وHACCP وISO9001، بنقدّم منتجات آمنة وفعّالة مبنية على مفهوم صحي واضح: من الطبيعة، وراجعين للطبيعة، وبنحط مصلحة العميل وجودة المنتج في المقام الأول."',
    strengths: [
      {
        title: 'قوة في المنتجات',
        desc: "بوصفها في طليعة البحث والتطوير والتقنيات، تلتزم جرين وورلد باختيار أفضل وأنقى الأعشاب من جميع أنحاء العالم، وبالعمل على تطوير منتجات متمايزة ومتنوّعة، من أجل تلبية احتياجات مختلف جوانب حياة الناس.",
      },
      {
        title: 'قوة في الخدمات',
        desc: "تمتلك جرين وورلد نظام خدمات متكاملًا ومتطورًا، مُصمَّمًا بعناية، وسير عمل فعّال يتكوّن من أكثر من 40 فرعًا، إضافة إلى فِرق خدمة احترافية وفِرق تدريب متخصّصة.",
      },
      {
        title: 'قوة في العلامة التجارية',
        desc: "بفضل صورتها العلامية التي تجسّد مفاهيم \"الخُضرة، والاحترافية، والأمان، والصحة، والعالمية\"، أصبحت جرين وورلد علامة موثوقة مدى الحياة لمستهلكيها حول العالم، وأضحت منتجات جرين وورلد جزءًا أساسيًا من حياتهم اليومية.",
      },
      {
        title: 'قوة في المفاهيم',
        desc: "من خلال التمسّك بقيمها الجوهرية وهي: \"الإنسان أولًا والصدق أساسًا؛ والعميل في المقام الأول والجودة قبل كل شيء\"، إلى جانب مفهومها الصحي \"من الطبيعة، ما هو أبعد من الطبيعة، والعودة إلى الطبيعة\"، تسعى جرين وورلد إلى ترسيخ موقعها الريادي في ابتكار وتطبيق مفاهيم أساليب العناية بالصحة.",
      },
      {
        title: 'قوة في البحث العلمي',
        desc: "تتمتّع الدكتورة ديمينغ لي، رئيسة جرين وورلد، بخبرات واسعة في الدراسات البيولوجية وإنجازات بحثية متميزة، مما أكسبها مكانة أكاديمية بارزة وشهرة واسعة في الأوساط العلمية البيولوجية على المستوى الدولي. ومن خلال بناء وقيادة فريق بحث وتطوير قوي يضم نخبة من الخبراء من مختلف أنحاء العالم، أسّست مركزًا للبحث والتطوير مزوّدًا بمعدّات متقدّمة يضمن الحفاظ على الريادة العلمية لمنتجات جرين وورلد.",
      },
      {
        title: 'قوة في التكنولوجيا',
        desc: "جرين وورلد مسجَّلة لدى هيئة الغذاء والدواء الأمريكية (FDA)، وحاصلة على شهادات HACCP وISO9001. وتعتمد الشركة أحدث التقنيات العلمية العالمية في الوقت المناسب، وتلتزم بسلسلة من المعاييٍر الدولية لضمان احتفاظها بموقعها",
      },
    ],

    // SECTION 2
    section2Title: 'ماذا تحقق من خلال عملك مع جرين وورلد؟',
    section2Desc: '"من خلال العمل مع جرين وورلد، لا تحصل فقط على فرصة لبدء مشروع مربح، بل تنضم إلى منظومة متكاملة تجمع بين أسلوب حياة صحي وطبيعي، ودعم قوي للأعمال، وبرامج تدريب احترافية، وحوافز مميّزة مثل السفر والمكافآت. إنّها فرصة لتطوير دخلك، والارتقاء بحياتك وحياة أسرتك، والمساهمة في تحسين جودة حياة الآخرين في الوقت نفسه."',
    benefits: [
      {
        title: 'أسلوب حياة صحي',
        desc: "من خلال المفهوم الصحي الذي تتبنّاه جرين وورلد: «من الطبيعة، ما هو أبعد من الطبيعة، والعودة إلى الطبيعة»، بات عدد متزايد من الشركاء يتمتّعون بصحةٍ جسدية جيدة، وأُسَر سعيدة، وأعمال تجارية ناجحة."
      },
      {
        title: 'دعم قوي للأعمال',
        desc: "نجحت جرين وورلد في التوسّع بأسواقها إلى أفريقيا، وأوراسيا، وجنوب شرق آسيا، وجنوب آسيا، وأمريكا الشمالية، وأنشأت أكثر من 40 فرعًا ومكتبًا حول العالم، مما وفّر دعمًا متكاملًا لشركائها في الأعمال على مستوى العالم. وفي الوقت نفسه، أسّست كلية جرين وورلد للأعمال نظامًا تدريبيًا شاملاً ومتكاملًا يساعد شركاء الأعمال على تطوير قدراتهم التشغيلية، ورفع كفاءتهم الذاتية، وتعزيز رصيدهم الثقافي، بما يضمن نموًا صحيًا ومستدامًا لأعمالهم."
      },
      {
        title: 'تحقيق قيمة أكبر للحياة',
        desc: "يحظى شركاء الأعمال كل عام بفرصة السفر إلى الخارج والاستمتاع برحلات مميّزة. وإلى جانب ذلك، تم استحداث «جائزة السيارة» و**«جائزة الفيلا»** لجميع شركاء الأعمال؛ حيث تُتوَّج لحظات الحصاد الناجحة بالتصفيق والتشجيع، بما يمنحهم مجدًا لا يُضاهى. وفي الوقت ذاته، يجسّد جميع شركاء الأعمال قيم جرين وورلد من خلال أفعالهم؛ فمن خلال مشاركتهم لمنتجات الصحة وفرص الأعمال المميّزة، يساعدون مزيدًا من الناس على عيش حياة عالية الجودة، ويشاركون مع جرين وورلد في ردّ الجميل للمجتمع، والاستمرار في مشاركة القيم معه، وبذلك يحقّقون قيمة أعظم لحياتهم."
      }
    ],

    // SECTION 3
    section3Title: 'حماية المستهلك',
    section3P1: '"3-في جرين وورلد نضع حقوق المستهلك في المقام الأول؛ لذلك نحرص على تقديم منتجات أصلية مضمونة وخدمات موثوقة بعد البيع، مدعومة بشبكة تضم أكثر من 40 فرعًا حول العالم. من خلال نظام واضح للضمان والاستبدال والاسترجاع،"',
    section3P2: '"تلتزم جرين وورلد دائمًا بتقديم منتجات وخدمات مُرضية للعملاء، ويستفيد أي عميل يقوم بشراء منتجات جرين وورلد من ضمان استهلاكي مطابق لها. وقد أنشأت جرين وورلد أكثر من 40 فرعًا حول العالم من أجل تقديم خدمات الضمان الاستهلاكي لجميع العملاء والمسوّقين.',
    section3P3: 'طالما تم شراء منتجات جرين وورلد عبر القنوات الرسمية، يمكن للعملاء استبدال المنتجات أو إرجاعها خلال 30 يومًا من تاريخ الشراء مع إبراز إيصال الشراء، بشرط ألا تكون المنتجات تالفة أو مفتوحة وأن تستوفي شروط الاستبدال أو الاسترجاع. يُرجى الاتصال بخط خدمة عملاء جرين وورلد لمزيد من التفاصيل.',
    section3P4: 'في حال تجاوزت عملية الشراء مدة 30 يومًا، يُرجى التعامل وفق القوانين الوطنية ذات الصلة.',
    section3P5: 'يُطبَّق نظام «الضمان الاستهلاكي» المذكور أعلاه فورًا، وتحتفظ جرين وورلد بالحق في التفسير النهائي لأحكامه."',

    // SECTION 4
    section4Title: 'منظومة جرين وورلد للتدريب',
    section4Desc: '"4-منذ عام 2014 جعلت جرين وورلد من التعليم والتدريب جزءًا أساسيًا من استراتيجيتها للنمو، فأنشأت مركز تدريب متكامل يركّز على بناء كفاءات شركاء الأعمال. من خلال فرق محاضرين متميّزة، وأكاديمية أعمال عالمية"',
    section4Btn: 'مركز التدريب',
    section4Quote: '"في عام 2014، أدرجت جرين وورلد إنشاء وتطوير نظام التعليم والتدريب ضمن استراتيجيتها لتطوير المؤسسة. وقد لخّصت الدكتورة ديمينغ لي، رئيسة جرين وورلد، هذا التوجّه في خطة تطوير تقول: "اعتبار إنشاء وتطوير نظام التعليم والتدريب محرّكًا لدفع تطوّر السوق، وجعل التعليم والتدريب في خدمة السوق وشركاء الأعمال بشكل كامل.""',
    section4p2: 'ومن أجل تحويل هذه الخطة إلى واقع، تُسرّع جرين وورلد وتيرة إعداد فريق متميّز من المحاضرين، وإنشاء كلية أعمال دولية، وتعزيز تطوير نظام التعليم عن بُعد، وتنفيذ جولات تدريبية عالمية، بهدف تقديم تدريب منهجي شامل في مجالات متعددة مثل تنمية الذات، ومهارات التسويق، وتطوير أسلوب التفكير، ومهارات القيادة وغيرها.',

    // SECTION 5
    section5Title: 'شبكة فروعنا العالمية',
    section5Desc: '"تملك جرين وورلد شبكة واسعة من مراكز الخدمة والفروع حول العالم، تشمل الصين، أفريقيا، آسيا، أوروبا والأمريكتين، لتكون قريبة من عملائها وشركاء أعمالها في كل منطقة. من خلال أرقام هواتف مخصّصة، بريد إلكتروني مباشر، وعناوين فروع معتمدة، توفّر الشركة دعمًا مستمرًا وخدمة ما بعد البيع، وتسهّل على العملاء الحصول على المساعدة والاستفسار عن المنتجات والخدمات أينما كانوا."',
    section5Btn: 'مركز الخدمة'
  },
  en: {
    heroTitle: 'Business Model',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Business Model',
    bannerText: '"Your partner towards a healthier and more prosperous lifestyle"',
    
    // SECTION 1
    section1Title: 'Company Strengths',
    section1Desc: '"At Green World, our strength is not only in the variety and quality of our herbal products, but also in an organized customer service, professional training teams, and a reliable brand present in people\'s daily lives. Supported by strong scientific research and internationally certified technology such as FDA, HACCP, and ISO9001, we provide safe and effective products based on a clear health concept: From nature, returning to nature, placing the customer\'s interest and product quality above all."',
    strengths: [
      {
        title: 'Strength in Products',
        desc: 'Being at the forefront of R&D and technologies, Green World is committed to selecting the best and purest herbs from around the world, and developing distinguished and diverse products to meet the needs of various aspects of people\'s lives.',
      },
      {
        title: 'Strength in Services',
        desc: 'Green World has a sophisticated and integrated service system, carefully designed, with an efficient workflow consisting of more than 40 branches, in addition to professional service teams and specialized training teams.',
      },
      {
        title: 'Strength in Brand',
        desc: 'Through its brand image embodying "Greenness, Professionalism, Safety, Health, and Globalization," Green World has become a lifelong trusted brand for its consumers worldwide, and its products have become an essential part of their daily lives.',
      },
      {
        title: 'Strength in Concepts',
        desc: 'By adhering to its core values: "People First and Honesty Foremost; Customer First and Quality Foremost," alongside its health concept "From Nature, Beyond Nature, and Back to Nature," Green World seeks to establish its leading position in innovating and applying health care concepts.',
      },
      {
        title: 'Strength in Scientific Research',
        desc: 'Dr. Deming Li, President of Green World, possesses extensive experience in biological studies and distinguished research achievements, giving her a prominent academic standing and widespread fame in global biological circles. By building and leading a strong R&D team consisting of global experts, she established an R&D center equipped with advanced instruments to ensure the continuous scientific leadership of Green World products.',
      },
      {
        title: 'Strength in Technology',
        desc: 'Green World is registered with the US FDA and certified with HACCP and ISO9001. The company adopts the latest global scientific technologies in a timely manner, and complies with a series of international standards to ensure its position.',
      },
    ],

    // SECTION 2
    section2Title: 'What do you achieve by working with Green World?',
    section2Desc: '"By working with Green World, you not only get the opportunity to start a profitable business, but you act as part of an integrated system that combines a healthy and natural lifestyle, strong business support, professional training programs, and distinguished incentives like travel and awards. It is an opportunity to improve your income, elevate your life and your family\'s life, and contribute to improving the quality of others\' lives."',
    benefits: [
      {
        title: 'Healthy Lifestyle',
        desc: 'Through Green World\'s health concept: "From Nature, Beyond Nature, and Back to Nature," a growing number of partners enjoy good physical health, happy families, and successful businesses.'
      },
      {
        title: 'Strong Business Support',
        desc: 'Green World has successfully expanded to Africa, Eurasia, Southeast Asia, South Asia, and North America, establishing over 40 branches globally. Meanwhile, Green World Business School has set up a comprehensive training system to help our business partners improve their operational capabilities, self-efficacy, and cultural capital, ensuring healthy and sustainable business growth.'
      },
      {
        title: 'Achieving Greater Life Value',
        desc: 'Every year, business partners get the opportunity to travel abroad and enjoy special trips. In addition, the "Car Award" and "Villa Award" have been established for all business partners; successful harvest moments are crowned with applause and encouragement, granting them unparalleled glory. At the same time, all business partners embody Green World\'s values; by sharing health products and great business opportunities, they help more people live high-quality lives.'
      }
    ],

    // SECTION 3
    section3Title: 'Consumer Protection',
    section3P1: '"At Green World, we put consumer rights first; therefore, we are keen to provide genuine guaranteed products and reliable after-sales services, supported by a network of over 40 branches worldwide. Through a clear warranty, exchange, and return system,"',
    section3P2: '"Green World is always committed to providing satisfying products and services to customers, and any customer who buys Green World products benefits from a corresponding consumer warranty. Green World has established over 40 branches worldwide to provide consumer warranty services to all customers and marketers.',
    section3P3: 'As long as Green World products are purchased via official channels, customers can exchange or return products within 30 days of purchase with a receipt, provided the products are undamaged and unopened, and meet the return or exchange conditions. Please contact the Green World customer service line for more details.',
    section3P4: 'If the purchase period exceeds 30 days, please proceed according to relevant national laws.',
    section3P5: 'The above "Consumer Warranty" system applies immediately, and Green World reserves the right to final interpretation of its provisions."',

    // SECTION 4
    section4Title: 'Green World Training System',
    section4Desc: '"Since 2014, Green World has made education and training a core part of its growth strategy, establishing an integrated training center focused on building business partners\' capabilities. Through distinguished lecturer teams and a global business academy"',
    section4Btn: 'Training Center',
    section4Quote: '"In 2014, Green World included the establishment and development of an education and training system in its enterprise development strategy. Dr. Deming Li summarized this direction in a development plan: "Considering the establishment and development of an educational and training system as an engine to drive market development, making education and training fully serve the market and business partners.""',
    section4p2: 'To turn this plan into reality, Green World is accelerating the preparation of an outstanding lecturer team, the establishment of an international business college, enhancing remote learning systems, and rolling out global training tours, aiming to provide comprehensive systematic training in areas such as self-development, marketing skills, mindset development, and leadership.',

    // SECTION 5
    section5Title: 'Our Global Branch Network',
    section5Desc: '"Green World has an extensive network of service centers and branches worldwide, including China, Africa, Asia, Europe, and the Americas, to be close to its customers and business partners in every region. Through dedicated phone numbers, direct emails, and certified branch addresses, the company provides continuous support and after-sales service, making it easy for customers to get help wherever they are."',
    section5Btn: 'Service Center'
  }
}

export default function BusinessModel() {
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

      {/* Hero Content text */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal text-white sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* SECTION 1 */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-16">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">{d.section1Title}</h2>
            <p className="text-lg leading-relaxed text-slate-700 max-w-4xl">
              {d.section1Desc}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {d.strengths.map((s, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50 p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-light/10 text-brand-dark">
                  <span className="text-xl font-bold">{idx + 1}</span>
                </div>
                <h3 className="mb-4 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2 */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-16">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              {d.section2Title}
            </h2>
            <p className="text-lg leading-relaxed text-slate-700 max-w-4xl">
              {d.section2Desc}
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {d.benefits.map((b, idx) => (
              <div key={idx} className="rounded-2xl bg-white p-8 shadow-sm transition hover:shadow-md border border-slate-100">
                <h3 className="mb-4 text-xl font-bold text-brand-dark">{b.title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-600 whitespace-pre-line">
                  {b.desc.replace(/\*\*(.*?)\*\*/g, '$1')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl border border-slate-100 bg-brand-dark/5 p-8 lg:p-12 shadow-sm text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand-light/20 text-brand-dark mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </span>
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              {d.section3Title}
            </h2>
            <div className="space-y-6 text-lg leading-relaxed text-slate-700 text-center">
              <p>
                {d.section3P1}
              </p>
              <div className={`bg-white p-6 rounded-2xl shadow-sm text-base text-slate-600 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                <p className="mb-4">
                  {d.section3P2}
                </p>
                <p className="mb-4">
                  {d.section3P3}
                </p>
                <p className="mb-4">
                  {d.section3P4}
                </p>
                <p className="font-semibold text-brand-dark">
                  {d.section3P5}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-10 lg:text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              {d.section4Title}
            </h2>
            <p className="text-lg leading-relaxed text-slate-700 max-w-3xl mx-auto">
              {d.section4Desc}
            </p>
            <div className="mt-8">
              <Link
                to="/business/training"
                className="inline-flex items-center justify-center rounded-full bg-brand-dark px-8 py-3 text-[15px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand-light"
              >
                {d.section4Btn}
              </Link>
            </div>
          </div>
          <div className={`rounded-2xl border-brand-light bg-white p-6 md:p-8 shadow-sm ${language === 'ar' ? 'border-l-4' : 'border-r-4'}`}>
            <p className="text-[15px] leading-relaxed text-slate-600 mb-4 font-semibold italic">
              {d.section4Quote}
            </p>
            <p className="text-[15px] leading-relaxed text-slate-600">
              {d.section4p2}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5 */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="lg:text-center">
            <h2 className="mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
              {d.section5Title}
            </h2>
            <p className="text-lg leading-relaxed text-slate-700 max-w-3xl mx-auto">
              {d.section5Desc}
            </p>
            <div className="mt-10">
              <Link
                to="/business/service"
                className="inline-flex items-center justify-center rounded-full bg-brand-dark px-10 py-4 text-[15px] font-bold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-brand-light"
              >
                {d.section5Btn}
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
