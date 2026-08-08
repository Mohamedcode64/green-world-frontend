import logoImage from '../assets/images/logo.png'

export const footerSection = {
  en: {
    cta: {
      title: 'Join Green World Global Network',
      description: 'Experience the power of nature and science combined. We provide high-quality natural health products globally.',
      buttonText: 'Get Started',
      buttonLink: '/contact',
    },
    company: {
      name: 'Green World',
      logo: logoImage,
      description: 'Green World is a global health and natural products company with 40+ branches worldwide, prioritizing science, quality, and natural health.',
      social: { facebook: '#', linkedin: '#', instagram: '#' },
      buttonText: 'Contact Headquarters',
      buttonLink: '/contact',
    },
    postsTitle: 'Recent Highlights',
    posts: [
      { category: 'Health', title: 'New Scientific Breakthroughs in Natural Health', link: '/blog' },
      { category: 'Company', title: 'Green World Expands Its Global Reach in Africa & Asia', link: '/blog' },
      { category: 'Products', title: 'The Incredible Benefits of Blueberry Extract', link: '/blog' },
    ],
    contact: {
      title: 'HQ Contact',
      phoneLabel: 'Call Us On:',
      phone: '400-651-0080',
      addressLabel: 'Address:',
      address: 'No. 123, West 11th Road, Free Trade Zone, Tianjin, China, 300308',
      emailLabel: 'Email:',
      email: 'world@world-food.com',
    },
    bottom: {
      copyright: 'Copyright © 2026 Green World. All rights reserved.',
      privacyText: 'Privacy & Policy',
      privacyLink: '#',
      termsText: 'Terms & Conditions',
      termsLink: '#',
      newsletterPlaceholder: 'Enter Your Email Address...',
      newsletterAriaLabel: 'Subscribe',
    },
  },
  ar: {
    cta: {
      title: 'انضم إلى شبكة جرين وورلد العالمية',
      description: 'اختبر قوة الطبيعة والعلوم معاً. نقدم منتجات صحية طبيعية عالية الجودة على مستوى العالم.',
      buttonText: 'ابدأ الآن',
      buttonLink: '/contact',
    },
    company: {
      name: 'جرين وورلد',
      logo: logoImage,
      description: 'جرين وورلد هي شركة عالمية متخصصة في منتجات الصحة الطبيعية تمتلك أكثر من 40 فرعاً حول العالم، والأولوية بها للعلوم والجودة والصحة الطبيعية.',
      social: { facebook: '#', linkedin: '#', instagram: '#' },
      buttonText: 'تواصل مع الإدارة',
      buttonLink: '/contact',
    },
    postsTitle: 'أحدث الأخبار',
    posts: [
      { category: 'الصحة', title: 'اختراقات علمية جديدة في مجال الصحة الطبيعية', link: '/blog' },
      { category: 'الشركة', title: 'توسع جرين وورلد في أفريقيا وآسيا', link: '/blog' },
      { category: 'المنتجات', title: 'الفوائد المذهلة لمستخلص التوت الأزرق', link: '/blog' },
    ],
    contact: {
      title: 'تواصل مع المقر الرئيسي',
      phoneLabel: 'اتصل بنا:',
      phone: '400-651-0080',
      addressLabel: 'العنوان:',
      address: 'رقم 123، الطريق الحادي عشر الغربي، منطقة التجارة الحرة، تيانجين، الصين، 300308',
      emailLabel: 'البريد الإلكتروني:',
      email: 'world@world-food.com',
    },
    bottom: {
      copyright: 'حقوق الطبع والنشر © 2026 جرين وورلد. جميع الحقوق محفوظة.',
      privacyText: 'سياسة الخصوصية',
      privacyLink: '#',
      termsText: 'الشروط والأحكام',
      termsLink: '#',
      newsletterPlaceholder: 'أدخل بريدك الإلكتروني...',
      newsletterAriaLabel: 'اشترك',
    },
  }
}
