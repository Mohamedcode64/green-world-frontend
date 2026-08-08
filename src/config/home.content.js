// ============================================================
// Home Page Content Configuration — bilingual-ready
// Edit section content here. All sections support ar/en.
// ============================================================

// ─── HERO SLIDES ──────────────────────────────────────────
export const heroSlides = {
  ar: [
    {
      badge: 'منذ عام 1994',
      title: 'طبيعي. صحي. موثوق.',
      subtitle: 'نقدم حلولاً طبيعية وصحية مدروسة لتحسين جودة الحياة والصحة العامة.',
      cta: { label: 'استكشف منتجاتنا', to: '/shop' },
    },
    {
      badge: 'جودة دولية',
      title: 'وفق أعلى المعايير الدولية',
      subtitle: 'منتجاتنا معتمدة دولياً ومصنوعة بأرقى الخامات الطبيعية لضمان سلامتك.',
      cta: { label: 'تعرف علينا', to: '/about' },
    },
    {
      badge: 'بحث وتطوير',
      title: 'نبتكر من أجل صحتك',
      subtitle: 'فريق علمي متخصص يعمل دائماً على تطوير منتجات طبيعية تلبي احتياجاتك الحقيقية.',
      cta: { label: 'منتجاتنا', to: '/shop' },
    },
    {
      badge: 'خبرة 30 عاماً',
      title: 'شريك صحتك الموثوق',
      subtitle: 'ثلاثة عقود من الخبرة في مجال الصحة الطبيعية والمنتجات المستدامة.',
      cta: { label: 'تواصل معنا', to: '/contact' },
    },
  ],
  en: [
    {
      badge: 'Since 1994',
      title: 'Natural. Healthy. Trusted.',
      subtitle: 'We deliver science-backed natural solutions that improve health and quality of life.',
      cta: { label: 'Explore Products', to: '/shop' },
    },
    {
      badge: 'International Quality',
      title: 'Meeting Global Standards',
      subtitle: 'Our products are internationally certified and crafted from the finest natural ingredients.',
      cta: { label: 'About Us', to: '/about' },
    },
    {
      badge: 'R&D Excellence',
      title: 'We Innovate for Your Health',
      subtitle: 'Our scientific team constantly develops natural products tailored to your real needs.',
      cta: { label: 'Our Products', to: '/shop' },
    },
    {
      badge: '30 Years of Expertise',
      title: 'Your Trusted Health Partner',
      subtitle: 'Three decades of expertise in natural health and sustainable product innovation.',
      cta: { label: 'Contact Us', to: '/contact' },
    },
  ],
}

// ─── ABOUT SECTION ────────────────────────────────────────
export const aboutContent = {
  ar: {
    badge: 'من نحن',
    title: 'جرين وورلد — رحلة من الطبيعة إلى صحتك',
    description:
      'تأسست شركة جرين وورلد عام 1994 بهدف تقديم أفضل المنتجات الطبيعية والصحية. نجمع بين البحث العلمي الدقيق والموارد الطبيعية الفاخرة لنوفر لعملائنا منتجات موثوقة تُحسّن جودة حياتهم يوماً بعد يوم.',
    bullets: [
      'تأسست عام 1994 بخبرة تمتد لأكثر من 30 عاماً',
      'بحث وتطوير علمي مستمر لضمان الجودة',
      'منتجات طبيعية 100% معتمدة دولياً',
      'خدمة عملاء متميزة وشراكات موثوقة عالمياً',
    ],
    cta: 'اعرف المزيد',
  },
  en: {
    badge: 'About Us',
    title: 'Green World — Bridging Nature & Your Health',
    description:
      'Founded in 1994, Green World was established with a clear mission: to bring the finest natural and health-oriented products to our clients. We combine rigorous scientific research with premium natural resources to deliver trusted products that improve lives every day.',
    bullets: [
      'Founded in 1994 with 30+ years of expertise',
      'Continuous scientific research & development',
      '100% natural products with international certifications',
      'Premium client service and trusted global partnerships',
    ],
    cta: 'Learn More',
  },
}

// ─── STATS / WHY GREEN WORLD ──────────────────────────────
export const statsContent = {
  ar: {
    badge: 'لماذا جرين وورلد',
    title: 'ما يميزنا',
    description: 'ثلاثة عقود من الالتزام بالجودة الطبيعية والريادة الصحية.',
    items: [
      { icon: 'globe', stat: '+30', label: 'عاماً من الخبرة', description: 'خبرة راسخة في قطاع الصحة الطبيعية' },
      { icon: 'shield', stat: '100%', label: 'منتجات طبيعية', description: 'خامات طبيعية نقية بدون مواد صناعية ضارة' },
      { icon: 'award', stat: 'معتمد', label: 'دولياً', description: 'شهادات جودة من أرقى الهيئات الدولية' },
      { icon: 'leaf', stat: 'R&D', label: 'بحث وتطوير', description: 'فريق علمي متخصص يعمل على الابتكار المستمر' },
      { icon: 'users', stat: '+50K', label: 'عميل راضٍ', description: 'ثقة عملاء في مختلف أنحاء العالم' },
      { icon: 'heart', stat: 'أولاً', label: 'العميل دائماً', description: 'خدمة استثنائية ترتكز على رضا العملاء' },
    ],
  },
  en: {
    badge: 'Why Green World',
    title: 'What Sets Us Apart',
    description: 'Three decades of commitment to natural quality and health leadership.',
    items: [
      { icon: 'globe', stat: '30+', label: 'Years of Expertise', description: 'Deep-rooted expertise in the natural health sector' },
      { icon: 'shield', stat: '100%', label: 'Natural Products', description: 'Pure natural ingredients, free from harmful synthetics' },
      { icon: 'award', stat: 'Certified', label: 'Internationally', description: 'Quality certifications from top international bodies' },
      { icon: 'leaf', stat: 'R&D', label: 'Research & Dev', description: 'A dedicated science team driving continuous innovation' },
      { icon: 'users', stat: '50K+', label: 'Happy Clients', description: 'Trusted by clients across the globe' },
      { icon: 'heart', stat: 'First', label: 'Client Always', description: 'Exceptional service built on customer satisfaction' },
    ],
  },
}

// ─── WHY CHOOSE US ────────────────────────────────────────
export const whyChooseContent = {
  ar: {
    badge: 'سبب اختيارنا',
    title: 'لماذا تختار جرين وورلد؟',
    description: 'شريكك الموثوق في رحلة الصحة الطبيعية.',
    reasons: [
      { icon: 'check', title: 'جودة موثوقة', description: 'كل منتج يخضع لفحوصات جودة صارمة قبل الوصول إليك.' },
      { icon: 'check', title: 'مكونات طبيعية', description: 'نستخدم فقط المكونات الطبيعية النقية المصدر بعناية.' },
      { icon: 'check', title: 'معايير دولية', description: 'توافق تام مع أعلى معايير الجودة والسلامة الدولية.' },
      { icon: 'check', title: 'خدمة عالمية', description: 'شبكة شراكات دولية تضمن لك أفضل تجربة في أي مكان.' },
    ],
  },
  en: {
    badge: 'Why Choose Us',
    title: 'Why Choose Green World?',
    description: 'Your trusted partner on the natural health journey.',
    reasons: [
      { icon: 'check', title: 'Trusted Quality', description: 'Every product passes rigorous quality checks before reaching you.' },
      { icon: 'check', title: 'Natural Ingredients', description: 'We use only carefully sourced pure natural ingredients.' },
      { icon: 'check', title: 'International Standards', description: 'Full compliance with the highest international quality and safety standards.' },
      { icon: 'check', title: 'Global Service', description: 'International partnership network ensuring the best experience everywhere.' },
    ],
  },
}

// ─── QUALITY / CERTIFICATIONS ─────────────────────────────
export const qualityContent = {
  ar: {
    badge: 'الجودة والاعتماد',
    title: 'وعدنا بالجودة المثلى',
    description:
      'في جرين وورلد، الجودة ليست مجرد كلمة — هي فلسفة راسخة تنعكس في كل مرحلة من مراحل الإنتاج. نلتزم بأعلى معايير الجودة الدولية ونسعى دائماً لتجاوز توقعاتك.',
    points: [
      'اعتماد جودة دولي من هيئات متخصصة معترف بها عالمياً',
      'مرافق إنتاج وفق المعايير الدولية وبأحدث التقنيات',
      'اختبارات صارمة في كل مراحل التصنيع والتعبئة',
      'سجل حافل من الثقة والموثوقية على مدار 30 عاماً',
    ],
  },
  en: {
    badge: 'Quality & Certifications',
    title: 'Our Commitment to Excellence',
    description:
      'At Green World, quality is not just a word — it is a deeply held philosophy reflected in every stage of production. We uphold the highest international quality standards and always strive to exceed your expectations.',
    points: [
      'International quality certifications from globally recognized bodies',
      'Production facilities meeting international standards with state-of-the-art technology',
      'Rigorous testing at every stage of manufacturing and packaging',
      '30-year track record of trust and reliability',
    ],
  },
}

// ─── TESTIMONIALS ─────────────────────────────────────────
export const testimonialsContent = {
  ar: {
    badge: 'آراء عملائنا',
    title: 'ماذا يقول عملاؤنا؟',
    items: [
      {
        clientKey: 'client_1',
        name: 'محمد الأحمدي',
        role: 'مدير مشتريات',
        text: 'تعاملنا مع جرين وورلد منذ سنوات وهم دائماً يتجاوزون توقعاتنا. الجودة ثابتة والتسليم في موعده.',
        rating: 5,
      },
      {
        clientKey: 'client_2',
        name: 'سارة المنصور',
        role: 'مسؤولة التطوير',
        text: 'منتجات طبيعية عالية الجودة وفريق دعم محترف. شريك موثوق في رحلتنا الصحية.',
        rating: 5,
      },
      {
        clientKey: 'client_4',
        name: 'خالد الرشيد',
        role: 'مدير عام',
        text: 'مستوى الاحترافية والالتزام بالمعايير الدولية جعل جرين وورلد خياراً استراتيجياً لمؤسستنا.',
        rating: 5,
      },
      {
        clientKey: 'client_5',
        name: 'نورة الزهراني',
        role: 'رئيسة قسم الصحة',
        text: 'كنت متشككة في البداية، لكن تجربتنا الأولى كانت ممتازة. التزموا بكل تفاصيل الطلب.',
        rating: 5,
      },
      {
        clientKey: 'client_male_1',
        name: 'أحمد البلوشي',
        role: 'مدير العمليات',
        text: 'العلاقة مع جرين وورلد شراكة حقيقية. يفهمون احتياجاتنا ويقدمون حلولاً عملية ومؤثرة.',
        rating: 5,
      },
      {
        clientKey: 'client_6',
        name: 'ريم العتيبي',
        role: 'مديرة برامج',
        text: 'من أول تواصل وحتى الاستلام، كل شيء كان سلساً ومحترفاً. أنصح الجميع بالتعامل معهم.',
        rating: 5,
      },
    ],
  },
  en: {
    badge: 'Client Testimonials',
    title: 'What Our Clients Say',
    items: [
      {
        clientKey: 'client_1',
        name: 'Mohammed Al-Ahmadi',
        role: 'Procurement Manager',
        text: 'We have worked with Green World for years and they consistently exceed our expectations. Quality is consistent and delivery is always on time.',
        rating: 5,
      },
      {
        clientKey: 'client_2',
        name: 'Sara Al-Mansour',
        role: 'Development Manager',
        text: 'Premium natural products and a professional support team. A reliable partner in our health journey.',
        rating: 5,
      },
      {
        clientKey: 'client_4',
        name: 'Khalid Al-Rashid',
        role: 'General Manager',
        text: 'The level of professionalism and compliance with international standards made Green World a strategic choice for our organization.',
        rating: 5,
      },
      {
        clientKey: 'client_5',
        name: 'Noura Al-Zahrani',
        role: 'Health Division Head',
        text: 'I was skeptical at first, but our first experience was excellent. They honored every detail of the order.',
        rating: 5,
      },
      {
        clientKey: 'client_male_1',
        name: 'Ahmed Al-Balushi',
        role: 'Operations Manager',
        text: 'The relationship with Green World is a true partnership. They understand our needs and deliver practical, impactful solutions.',
        rating: 5,
      },
      {
        clientKey: 'client_6',
        name: 'Reem Al-Otaibi',
        role: 'Programs Director',
        text: 'From the first contact to delivery, everything was smooth and professional. I recommend them to everyone.',
        rating: 5,
      },
    ],
  },
}

// ─── CTA ─────────────────────────────────────────────────
export const ctaContent = {
  ar: {
    badge: 'ابدأ رحلتك',
    title: 'مستعد لاكتشاف عالم الصحة الطبيعية؟',
    description: 'انضم إلى آلاف العملاء حول العالم الذين يثقون في جرين وورلد لتحسين صحتهم وجودة حياتهم.',
    cta1: { label: 'استكشف المنتجات', to: '/shop' },
    cta2: { label: 'تواصل معنا', to: '/contact' },
  },
  en: {
    badge: 'Start Your Journey',
    title: 'Ready to Discover Natural Health?',
    description: 'Join thousands of clients worldwide who trust Green World to improve their health and quality of life.',
    cta1: { label: 'Explore Products', to: '/shop' },
    cta2: { label: 'Contact Us', to: '/contact' },
  },
}

// ─── FEATURED PRODUCTS SECTION LABELS ────────────────────
export const featuredProductsContent = {
  ar: {
    badge: 'ماذا نقدم',
    title: 'ماذا نقدم لعملائنا',
    description: 'مجموعة مختارة من منتجاتنا الطبيعية والصحية الأكثر طلباً.',
    cta: { label: 'عرض جميع المنتجات', to: '/shop' },
    loading: 'جاري التحميل...',
    empty: 'لا توجد منتجات حالياً.',
    viewDetails: 'عرض التفاصيل',
  },
  en: {
    badge: 'What We Offer',
    title: 'What We Offer Our Clients',
    description: 'A curated selection of our most sought-after natural and health products.',
    cta: { label: 'View All Products', to: '/shop' },
    loading: 'Loading products...',
    empty: 'No products available at this time.',
    viewDetails: 'View Details',
  },
}
