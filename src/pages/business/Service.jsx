import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import PageHero from '../../components/common/PageHero.jsx'
import paanarImg from '../../assets/images/Business Images/paanar.jpg'

const content = {
  ar: {
    heroTitle: 'الخدمات – Service',
    breadcrumbsRoot: 'الرئيسية',
    breadcrumbsBusiness: 'الأعمال',
    breadcrumbsCurrent: 'الخدمات',
    bannerText: '"إمكانات عالمية تدعم النمو والاستدامة"',
    intro: '"تقدم Green World مجموعة متنوعة من الخدمات المصممة خصيصًا لتلبية احتياجات عملائنا. سواء كانت خدمات ما بعد البيع أو دعم العملاء، نحن نحرص على تقديم أفضل تجربة ممكنة."',
    globalReachTitle: 'شبكة واسعة لخدمتكم',
    globalReachDesc: '"تمتلك Green World شبكة واسعة من مراكز الخدمة والفروع حول العالم، تشمل الصين، أفريقيا، آسيا، أوروبا والأمريكتين، لتكون قريبة من عملائها وشركاء أعمالها في كل منطقة. من خلال أرقام هواتف مخصّصة، بريد إلكتروني مباشر، وعناوين فروع معتمدة، توفّر الشركة دعمًا مستمرًا وخدمة ما بعد البيع، وتسهّل على العملاء الحصول على المساعدة والاستفسار عن المنتجات والخدمات أينما كانوا."',
    hqTitle: 'المركز الرئيسي العالمي',
    hqHotline: 'الخط الساخن',
    hqFax: 'الفاكس',
    hqEmail: 'البريد الإلكتروني',
    hqAddressLabel: 'العنوان',
    hqAddress: 'No. 123, West 11th Road, Free Trade Zone (Airport Economic Area), Tianjin, China, 300308',
    directoryTitle: 'دليل الفروع العالمية',
    directoryDesc: 'اختر المنطقة لاستعراض الفروع المعتمدة في دولتك',
    ctaPre: 'لم تجد الفرع المناسب؟',
    ctaBtn: 'تواصل مع الإدارة العامة'
  },
  en: {
    heroTitle: 'Service',
    breadcrumbsRoot: 'Home',
    breadcrumbsBusiness: 'Business',
    breadcrumbsCurrent: 'Service',
    bannerText: '"Global capabilities supporting growth and sustainability"',
    intro: '"Green World offers a variety of services specially designed to meet the needs of our customers. Whether it is after-sales services or customer support, we are keen to provide the best possible experience."',
    globalReachTitle: 'Extensive Network at Your Service',
    globalReachDesc: '"Green World has an extensive network of service centers and branches worldwide, covering China, Africa, Asia, Europe, and the Americas, to be close to its customers and business partners in every region. Through dedicated phone numbers, direct emails, and certified branch addresses, the company provides continuous support and after-sales service, making it easy for customers to get help and inquire about products and services wherever they are."',
    hqTitle: 'Global Headquarters',
    hqHotline: 'Hotline',
    hqFax: 'Fax',
    hqEmail: 'Email',
    hqAddressLabel: 'Address',
    hqAddress: 'No. 123, West 11th Road, Free Trade Zone (Airport Economic Area), Tianjin, China, 300308',
    directoryTitle: 'Global Branches Directory',
    directoryDesc: 'Select regions to view certified branches in your country',
    ctaPre: 'Did not find the right branch?',
    ctaBtn: 'Contact General Administration'
  }
}


const REGIONS = [
  {
    region: 'الخدمات الوطنية (الصين) - National Service',
    branches: [
      { name: 'China branch', phone: '0086-4006510080', fax: '0086-22-24896549', email: 'kefu@world-food.com', address: 'No. 123, West 11th Road, Free Trade Zone (Airport Economic Area), Tianjin, China, 300308' }
    ]
  },
  {
    region: 'آسيا - Asia',
    branches: [
      { name: 'Indonesia branch', phone: '0062-021-29512199; 0062-021-29512198', email: 'greenworld_indonesia@world-food.com', address: 'JL. DR. Muwardi 2 No. 9B-9C, Grogol, Jakarta Barat 11450' },
      { name: 'Pakistan Lahore branch', phone: '0092-4235772213', fax: '0092-4235772214', email: 'greenworld_pakistan@world-food.com', address: 'House No.68-A, Block C,Gulberb III, Lahore, Pakistan' },
      { name: 'Pakistan Rawalpindi branch', phone: '92 51 4572137；923135205314', fax: '0092-514572139', email: 'greenworld_pakistan@world-food.com', address: 'Mezzanine Floor, M-02 & 03, Mid City Mall, Satellite Town, Murree Road, Rawalpindi, PAKISTAN.' },
      { name: 'Thailand branch', phone: '0066-29333588', fax: '0066-29333698', email: 'greenworld_thailand@world-food.com', address: 'No. 139/23-25 Soichockchai 4 Ladprow Road 53, Sapansoong Wangthonglhang, Bangkok, Thailand 10310' },
      { name: 'Myanmar branch', phone: '00959771957758', email: 'greenworldmyanmar@world-food.com', address: 'No.14, Khay Mar Thi (1) Lane, Thiri Yadanar Yeik Thar Housing, (3) Quarters, Thingangyun Township,Yangon, Myanmar' },
      { name: 'Bangladesh branch', phone: '+88-01322893171 / +88-01322893175', email: 'greenworld_bangladesh@world-food.com', address: 'Skylark MAK84,Road 11,Block D, Banani Model Town, Dhaka,Bangladesh-1213.' }
    ]
  },
  {
    region: 'أفريقيا - Africa',
    branches: [
      { name: 'African regional headquarters (South Africa)', phone: '0027-114842289', fax: '0027-114842290', email: 'greenworld.africa@yahoo.com', address: 'Second Floor, St Davids Place, Parktown, Johannesburg, South Africa' },
      { name: 'South Africa Johannesburg branch', phone: '0011-4842289', email: 'greenworld_johannesburg@world-food.com', address: 'First floor, No. 23 Wellington Road, Parktown, Johannesburg South Africa' },
      { name: 'South Africa Durban branch', phone: '0027-313040240', fax: '0027-313048864', email: 'greenworld_durban@world-food.com', address: '5th Floor, Sage Life House, 21 Field Street, Durban, 4001 South Africa' },
      { name: 'South Africa Cape Town branch', phone: '0219452284', email: 'greenworld_capetown@world-food.com', address: '7 Oosterzee Street Belleville Western Cape South Africa' },
      { name: 'Mozambique branch', phone: '+258 21415660', fax: '+258 21415604', email: 'greenworld_mozambique@world-food.com', address: 'Casa No 86, Bairro Maxaquene, Road 3253, Maputo' },
      { name: 'Angola branch', phone: '00244-949686866', email: 'greenworld_angola@world-food.com', address: 'Vila Alice Rua Antonio Bruto Numero 18, Angola Luanda' },
      { name: 'Cameroon branch', phone: '00237-670944794', email: 'greenworld_cameroon@world-food.com', address: 'Avenue des palmiers bonapriso opposite sports hotel' },
      { name: 'Ghana branch', phone: '00233(0)302545423', email: 'greenworld_ghana@world-food.com', address: 'PO Box 188Madina, Accra 49 Pawpaw Street, American House, East Legon, Accra' },
      { name: 'Kenya branch', phone: '00254-207852288', email: 'greenworld_kenya@world-food.com', address: '5th Floor Rhapta Heights, Rhapta Road Westlands, Nairobi, Kenya' },
      { name: 'Nigeria Abuja branch', phone: '00234-8132083691', email: 'greenworld_abuja@world-food.com', address: '69 A7 Road Off 69A3 32 ROAD 6th Avenue Gwarinpa Abuja' },
      { name: 'Nigeria Lagos branch', phone: '00234 9039385063', email: 'greenworld_lagos@world-food.com', address: 'No. 6B Adeyemo Alakija Street,GRA, Ikeja, Lagos State' },
      { name: 'Uganda branch', phone: '00256-393 206 237', email: 'greenworld_uganda@world-food.com', address: 'Plot23, Soliz House, Lumumba Avenue, Kamapala Uganda' },
      { name: 'Zambia branch', phone: '+260971802266', email: 'greenworld_zambia@world-food.com', address: 'No. 28, Chakeluka Road, Olympia, Lusaka, Zambia.' },
      { name: 'Zimbabwe branch', phone: '00263773333300', email: 'greenworld_zimbabwe@world-food.com', address: 'No. 8A Nobel Close Highfield Arare Zimbabwe' },
      { name: 'Madagascar branch', phone: '00261-332412416', email: 'greenworld_madagascar@world-food.com', address: '204, Galerie Feima, Independent Avenue, Madagascar' },
      { name: 'Sudan branch', phone: '+249969548741', email: 'greenworld_sudan@world-food.com', address: 'Block No.47, House No.178/1, lbaid Khatim Street, Arkawit, Khartoum, Sudan.' },
      { name: 'Benin Branch', phone: '00229-67221116', address: '100 meters from Tokpota pharmacie Davo Porto-Novo, Benin' },
      { name: 'Burkina Faso Branch', phone: '00226-64 07 14 55', address: '9GJ6+GJM, Ave de la Croix Rouge, Zone du Bois, Ouagadougou, Burkina Faso' },
      { name: 'Mali Branch', phone: '00223-93096014', address: 'Bamako quartier Djikoroni Golf près de la pâtisserie Papito.' },
      { name: 'Egypt Branch', phone: '00202-33388970', address: 'Al-Ansar St., building No.53 Dokki, Giza, Cairo, Egypt' },
      { name: 'DRC Kinshasa Branch', phone: '00243-981 491 224', address: '8ème RUE, NUMERO 3, QUARTIER INDUSTRIEL, COMMUNE DE LIMETE. Kinshasa / R. D. CONGO' },
      { name: 'Cote d\'Ivoire Branch', phone: '00225-0758638247', email: 'greenworld_cotedivoire@world-food.com', address: 'Siège de Green World.CI 2 Plateaux 7eme tranche prêt de l’ancienne SONATT' },
      { name: 'Congo-Brazzaville branch', phone: '00242-067027247', address: 'Nous sommes sur la rue lofulakari numéro 8 commune de Moungali à Brazzaville' },
      { name: 'Tchad branch', phone: '+237 6 70 06 35 11', address: '33X9+PH3, N\'Djamena, Tchad' },
      { name: 'Togo branch', phone: '+2250758638247', address: 'Adidogomé Wonyomé non loin de la station Yatt & Co à 100m du goudron' },
      { name: 'Gabon branch', phone: '+24177846125', address: '7 th floor BP 13244 Résidence HABIBA (RdC Avenue de Cointet, Libreville Gabon)' },
      { name: 'Namibia Branch', phone: '+264 81 644 7542', address: 'No.10 INM center oshakati Namibia' },
      { name: 'Liberia branch', phone: '+231773474704', address: 'SKD Boulevard Junction, opposite connex gas station Monrovia' },
      { name: 'Sierra Leone Branch', phone: '+232 90289527', address: '56 big Waterloo street CBD Free Town Sierra Leone.' }
    ]
  },
  {
    region: 'أوروبا وأوراسيا - Europe & Eurasia',
    branches: [
      { name: 'Kazakhstan branch', phone: '007-7073636787', email: 'greenworld_kazakhstan@world-food.com', address: 'Room 338, No.143 Abay Avenue Almaty City, Kazakstan' },
      { name: 'Moldova branch', phone: '00373-22273144' },
      { name: 'Russia Moscow branch', phone: '007-9150565967' },
      { name: 'Russia Ufa branch', phone: '007-9174335070' },
      { name: 'Slovakia branch', phone: '00421-903543456' },
      { name: 'Tajikistan branch', phone: '00992-935171008', email: 'greenworld_tajikistan@world-food.com', address: 'St.Tursunzade 45 Dushanbe, Tajikistan' },
      { name: 'Ukraine Kiev branch', phone: '00380-442466796' },
      { name: 'Poland branch', phone: '+48790888317', email: 'greenworld@greenworldhealth.pl' }
    ]
  },
  {
    region: 'الأمريكتان - Americas',
    branches: [
      { name: 'Canada branch', phone: '(416)696-9858', email: 'greenworld_canada@world-food.com', address: '250 Consumers Road, unit 213, North York ON, M2J 4V6' },
      { name: 'USA branch', phone: '6097222056', email: 'greenworld_us@world-food.com', address: '13000 Midlantic Drive suite 001, Mount Laurel, NJ, 08054' },
      { name: 'Peru branch', phone: '(511) 745 7147', email: 'mariajosepacheco@world-food.com', address: 'Av. Arequipa No. 4446, Urb. Surquillo, Miraflores, Lima – Perú' },
      { name: 'Ecuador branch', phone: '(5932) 6038932', email: 'servicioalclienteec@world-food.com', address: 'Av 6 de Diciembre N25-96 y pasaje Batallas, Quito – Ecuador' },
      { name: 'Bolivia branch', phone: '(591) 61131113', email: 'juancarlosflores@world-food.com', address: 'Calle Inofuentes No. 1348. Ed. UPLAND. Piso 1, Oficina 1. Calacoto. La Paz – Bolivia' },
      { name: 'Mexico branch', email: 'atencionclientes@world-food.com', address: 'Aniceto Ortega 867, Col. Del Valle Centro, Alcaldía Benito Juárez, C.P. 03100 Ciudad de México, México' },
      { name: 'Colombia branch', email: 'nohorasantos@world-food.com' },
      { name: 'Chile branch', phone: '(+56) 9 4028 7206', address: 'Andrés Bello 2325, Local 1, Providencia, Santiago, Región Metropolitana - Chile.' },
      { name: 'El Salvador branch', phone: '(503) 75737265', address: 'Urb. Y Paseo Miralvalle No. 242, San Salvador – El Salvador.' }
    ]
  }
]

function BranchCard({ branch }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-md text-right flex flex-col h-full ring-1 ring-slate-900/5">
      <h3 className="mb-3 text-lg font-bold text-slate-800 border-b border-slate-100 pb-2" dir="ltr">{branch.name}</h3>
      <div className="space-y-3 flex-1">
        {branch.phone && (
          <div className="flex items-start gap-3 justify-end text-[15px] sm:text-base">
            <span className="text-slate-600 font-medium" dir="ltr">{branch.phone}</span>
            <span className="text-slate-400 shrink-0">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
            </span>
          </div>
        )}
        {branch.fax && (
          <div className="flex items-start gap-3 justify-end text-[15px] sm:text-base">
            <span className="text-slate-600 font-medium" dir="ltr">{branch.fax}</span>
            <span className="text-slate-400 shrink-0">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
            </span>
          </div>
        )}
        {branch.email && (
          <div className="flex items-start gap-3 justify-end text-[14px]">
            <a href={`mailto:${branch.email}`} className="text-brand-light hover:underline break-all" dir="ltr">{branch.email}</a>
            <span className="text-slate-400 shrink-0">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </span>
          </div>
        )}
        {branch.address && (
          <div className="flex items-start gap-3 justify-end text-[14px] mt-2 pt-2 border-t border-slate-50">
            <address className="text-slate-500 not-italic w-full break-all" dir="ltr">{branch.address}</address>
            <span className="text-slate-400 shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

function RegionAccordion({ region }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4 overflow-hidden outline-none bg-slate-50 rounded-2xl border border-slate-100">
      <button 
        type="button"
        className="flex w-full items-center justify-between p-6 transition hover:bg-slate-100"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-white shadow-sm border border-slate-100 shrink-0">
           <svg className={`w-5 h-5 text-brand-dark transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
        </div>
        <h2 className="text-xl font-bold tracking-tight text-brand-dark px-4 flex-1 rtl:text-right ltr:text-left">{region.region}</h2>
      </button>
      
      {isOpen && (
        <div className="p-6 pt-0 bg-slate-50">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {region.branches.map((b, idx) => (
              <BranchCard key={idx} branch={b} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Service() {
  const { language } = useLanguage()
  const d = content[language] || content['en']

  // Optionally extract language from regions since they contain "- " separation
  const getRegionName = (name) => {
    if (!name.includes(" - ")) return name;
    if (name.includes(" (الصين) - National Service")) {
      return language === 'ar' ? 'الخدمات الوطنية (الصين)' : 'National Service (China)'
    }
    const parts = name.split(" - ");
    return language === 'ar' ? parts[0] : parts[1];
  }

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

      {/* Hero / Banner Text */}
      <section className="bg-brand-dark py-12 text-center">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-2xl font-bold leading-normal text-white sm:text-3xl">
            {d.bannerText}
          </h2>
        </div>
      </section>

      {/* Intro section */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xl font-medium leading-relaxed text-brand-dark">
            {d.intro}
          </p>
        </div>
      </section>

      {/* Global Reach Section & HQ Overview */}
      <section className="bg-slate-50 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            
            <div className={`order-2 lg:order-1 relative h-full flex flex-col justify-center ${language === 'en' ? 'lg:text-left' : 'lg:text-right'}`}>
              <h2 className={`mb-6 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl text-center ${language === 'en' ? 'lg:text-left' : 'lg:text-right'}`}>
                {d.globalReachTitle}
              </h2>
              <p className={`text-lg leading-relaxed text-slate-600 mb-8 max-w-lg ${language === 'ar' ? 'lg:ml-auto' : 'lg:mr-auto'}`}>
                {d.globalReachDesc}
              </p>
            </div>
            
            <div className="order-1 lg:order-2">
              <div className={`rounded-3xl bg-white p-8 lg:p-12 shadow-xl border border-slate-100 text-center ${language === 'en' ? 'lg:text-left' : 'lg:text-right'}`}>
                <div className="inline-flex items-center justify-center p-3 rounded-full bg-brand-light/10 text-brand-dark mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-8">{d.hqTitle}</h3>
                <div className="space-y-6">
                  <div className={`flex flex-col gap-2 bg-slate-50 p-6 rounded-2xl ${language === 'ar' ? 'sm:flex-row-reverse sm:justify-between' : 'sm:flex-row sm:justify-start'} sm:items-center`}>
                     <span className={`text-slate-500 font-semibold sm:w-1/3 text-left ${language === 'ar' ? 'sm:text-right' : 'sm:text-left'}`}>{d.hqHotline}</span>
                     <span className={`text-xl font-bold text-brand-dark sm:w-2/3 text-left dir-ltr whitespace-nowrap overflow-hidden text-clip ${language === 'ar' ? 'sm:pl-4' : ''}`}>400-651-0080</span>
                  </div>
                  <div className={`flex flex-col gap-2 bg-slate-50 p-6 rounded-2xl ${language === 'ar' ? 'sm:flex-row-reverse sm:justify-between' : 'sm:flex-row sm:justify-start'} sm:items-center`}>
                     <span className={`text-slate-500 font-semibold sm:w-1/3 text-left ${language === 'ar' ? 'sm:text-right' : 'sm:text-left'}`}>{d.hqFax}</span>
                     <span className={`text-lg font-bold text-brand-dark sm:w-2/3 text-left dir-ltr whitespace-nowrap overflow-hidden text-clip ${language === 'ar' ? 'sm:pl-4' : ''}`}>022-24890456</span>
                  </div>
                  <div className={`flex flex-col gap-3 bg-slate-50 p-6 rounded-2xl sm:flex-col sm:justify-between ${language === 'ar' ? 'sm:items-end' : 'sm:items-start'}`}>
                     <span className={`text-slate-500 font-semibold ${language === 'ar' ? 'text-right' : 'text-left'}`}>{d.hqEmail}</span>
                     <a href="mailto:world@world-food.com" className="text-lg font-bold text-brand-light hover:underline dir-ltr truncate max-w-full">world@world-food.com</a>
                  </div>
                  <div className={`flex flex-col gap-3 bg-slate-50 p-6 rounded-2xl ${language === 'ar' ? 'sm:items-end' : 'sm:items-start'}`}>
                     <span className={`text-slate-500 font-semibold ${language === 'ar' ? 'text-right' : 'text-left'}`}>{d.hqAddressLabel}</span>
                     <address className="text-base text-slate-700 not-italic dir-ltr text-left">
                       {d.hqAddress}
                     </address>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Global Branches Regional Accordions */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-brand-dark">{d.directoryTitle}</h2>
            <p className="mt-4 text-slate-600 font-medium">{d.directoryDesc}</p>
          </div>
          
          <div className="max-w-6xl mx-auto space-y-4">
            {REGIONS.map((region, idx) => (
              <RegionAccordion key={idx} region={{...region, region: getRegionName(region.region)}} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional CTA */}
      <section className="bg-brand-dark/5 py-16 text-center">
        <p className="text-lg font-medium text-slate-700 mb-6">{d.ctaPre}</p>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center rounded-full bg-brand-dark px-10 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-light hover:shadow-lg hover:-translate-y-1"
        >
          {d.ctaBtn}
        </Link>
      </section>
    </div>
  )
}
