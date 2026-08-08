import React from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'

const content = {
  ar: {
    heroTitle: 'استدامة الأعمال وابتكار الرعاية الصحية العالمية',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    introHeadline: '"نحو عالم أكثر صحة بمنتجاتنا المبتكرة"',
    introText: '"في Green World، نحن ملتزمون بتقديم حلول صحية مبتكرة تسهم في تحسين حياة الناس حول العالم. من خلال نموذج أعمال مستدام يعتمد على البحث العلمي، والتوسع العالمي، نعمل دائمًا على تعزيز جودة حياتهم من خلال منتجات وخدمات تركز على الاستدامة و حماية المستهلك. نُكمل مسيرتنا بتقديم برامج تدريبية متميزة وضمان تقديم خدمات عالية الجودة لعملائنا في كل مكان."',
    cards: [
      {
        title: 'نقاط القوة للشركة',
        text: '"Green World تميزت على مدار عقود من التطور المستمر. مع أكثر من 300 منتج وأكثر من 20 شهادة دولية، نحن نحرص على تقديم منتجات صحية مبتكرة مدعومة بالبحث العلمي والتقنيات المتقدمة."',
        btn: 'اكتشف نقاط القوة للشركة',
        link: '/business/company-strengths'
      },
      {
        title: 'نموذج العمل التجاري',
        text: '"Green World تعتمد على نموذج عمل مستدام يعزز من قدرة الشركة على التوسع والنمو في الأسواق العالمية. نحن نقدم حلولًا مبتكرة معتمدًا على شراكات استراتيجية وممارسات تجارية حديثة."',
        btn: 'تعرف على نموذج العمل الخاص بنا',
        link: '/business/business-model'
      },
      {
        title: 'حماية المستهلك',
        text: '"في Green World، حماية حقوق المستهلك هي أولويتنا. نحرص على تقديم منتجات آمنة وفعّالة تلتزم بأعلى معايير الجودة لضمان سلامة المستهلكين."',
        btn: 'اكتشف كيفية حماية حقوق المستهلك',
        link: '/business/consumer-protection'
      },
      {
        title: 'مركز التدريب',
        text: '"تقدم Green World برامج تدريبية شاملة لتعزيز مهارات موظفينا وشركائنا، حيث تساهم هذه البرامج في تحقيق التميز في العمل. من خلال التدريب المستمر، نسعى لتقديم أفضل الخدمات والمنتجات لعملائنا حول العالم."',
        btn: 'استكشف برامج التدريب المتاحة',
        link: '/business/training'
      },
      {
        title: 'الخدمات',
        text: '"تقدم Green World مجموعة متنوعة من الخدمات المصممة خصيصًا لتلبية احتياجات عملائنا. سواء كانت خدمات ما بعد البيع أو دعم العملاء، نحن نحرص على تقديم أفضل تجربة ممكنة."',
        btn: 'اكتشف خدماتنا المتنوعة',
        link: '/business/service'
      },
      {
        title: 'البريد المقترح',
        text: '"إذا كانت لديك اقتراحات أو رسائل تود مشاركتها مع Green World، يمكنك التواصل معنا بسهولة من خلال صفحة البريد المقترح."',
        btn: 'أرسل اقتراحك الآن',
        link: '/business/suggested-mailbox'
      }
    ]
  },
  en: {
    heroTitle: 'Business Sustainability and Global Healthcare Innovation',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    introHeadline: '"Towards a healthier world with our innovative products"',
    introText: '"At Green World, we are committed to providing innovative health solutions that contribute to improving the lives of people around the world. Through a sustainable business model based on scientific research and global expansion, we always work to enhance their quality of life with products and services focused on sustainability and consumer protection. We complete our journey by providing exceptional training programs and ensuring high-quality services to our clients everywhere."',
    cards: [
      {
        title: 'Company Strengths',
        text: '"Green World has distinguished itself over decades of continuous development. With more than 300 products and over 20 international certificates, we are dedicated to providing innovative health products backed by scientific research and advanced technologies."',
        btn: 'Discover Company Strengths',
        link: '/business/company-strengths'
      },
      {
        title: 'Business Model',
        text: '"Green World relies on a sustainable business model that enhances the company’s ability to expand and grow in global markets. We provide innovative solutions based on strategic partnerships and modern business practices."',
        btn: 'Learn about our Business Model',
        link: '/business/business-model'
      },
      {
        title: 'Consumer Protection',
        text: '"At Green World, protecting consumer rights is our priority. We are keen on providing safe and effective products that adhere to the highest quality standards to ensure consumer safety."',
        btn: 'Discover how we protect consumer rights',
        link: '/business/consumer-protection'
      },
      {
        title: 'Training Center',
        text: '"Green World provides comprehensive training programs to enhance the skills of our employees and partners, as these programs contribute to achieving excellence. Through continuous training, we strive to provide the best services and products to our global clients."',
        btn: 'Explore available Training Programs',
        link: '/business/training'
      },
      {
        title: 'Service',
        text: '"Green World offers a variety of services tailor-made to meet the needs of our clients. Whether it is after-sales services or customer support, we are dedicated to providing the best possible experience."',
        btn: 'Discover our diverse services',
        link: '/business/service'
      },
      {
        title: 'Suggested Mailbox',
        text: '"If you have suggestions or messages you would like to share with Green World, you can easily contact us through the Suggested Mailbox page."',
        btn: 'Send your suggestion now',
        link: '/business/suggested-mailbox'
      }
    ]
  }
}

export default function Business() {
  const { language } = useLanguage()
  const d = content[language] || content['en']

  return (
    <div className="bg-white">
      <PageHero
        title={d.heroTitle}
        backgroundImage={paanarImg}
        breadcrumbs={[
          { label: d.breadcrumbsRoot, to: '/' },
          { label: d.breadcrumbsBusiness },
        ]}
      />

      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-relaxed text-white sm:text-3xl">
            {d.introHeadline}
          </h2>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
          <p className="text-lg leading-relaxed text-slate-700">
            {d.introText}
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {d.cards.map((card, idx) => (
              <div key={idx} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="flex-1 p-8">
                  <h3 className="mb-4 text-xl font-bold text-brand-dark">{card.title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600">
                    {card.text}
                  </p>
                </div>
                <div className="bg-slate-50 p-6">
                  <Link
                    to={card.link}
                    className="inline-flex w-full items-center justify-center rounded-full bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-light text-center"
                  >
                    {card.btn}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
