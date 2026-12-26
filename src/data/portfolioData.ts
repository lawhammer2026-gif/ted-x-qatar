import { PORTFOLIO_IMAGES } from './assets';
import type {
  Language,
  PortfolioProject,
  ProjectCategory,
  ServiceItem,
  SkillGroup,
} from '../types';

export const PROFILE = {
  brand: 'TED X QATAR',
  ownerNameAr: 'محمد خليل محمد العقيدي',
  ownerNameEn: 'Mohammed Khalil Mohammed Al-Oqaidi',
  roleAr: 'الوكيل الحصري · مهندس حلول تقنية ومكونات حاسوب',
  roleEn: 'Exclusive Agent · Technology & Hardware Solutions',
  email: 'muhammdkhalil90@gmail.com',
  locationAr: 'قطر · وقريباً بغداد — الكرادة، العراق',
  locationEn: 'Qatar · Coming Soon to Baghdad, Al-Karrada, Iraq',
} as const;

export const OFFICIAL_BRANDS = [
  'NVIDIA',
  'AMD',
  'Intel',
  'ASUS',
  'MSI',
  'Gigabyte',
  'Corsair',
  'Kingston',
  'Samsung',
  'Western Digital',
  'Seagate',
  'Cooler Master',
  'DeepCool',
  'Logitech',
  'Razer',
] as const;

export const PROJECT_CATEGORIES: { id: ProjectCategory; labelAr: string; labelEn: string }[] = [
  { id: 'all', labelAr: 'جميع الأعمال', labelEn: 'All Work' },
  { id: 'workstations', labelAr: 'محطات العمل والألعاب', labelEn: 'Workstations' },
  { id: 'hardware', labelAr: 'مكونات الهاردوير', labelEn: 'Hardware' },
  { id: 'infrastructure', labelAr: 'التجهيز والبنية التحتية', labelEn: 'Infrastructure' },
  { id: 'branding', labelAr: 'التطوير والهوية الرقمية', labelEn: 'Digital & Brand' },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'flagship-liquid-workstation',
    titleAr: 'محطة عمل وألعاب مخصصة بالتبريد المائي',
    titleEn: 'Custom Liquid-Cooled Flagship Workstation',
    category: 'workstations',
    categoryLabelAr: 'محطات العمل',
    categoryLabelEn: 'Workstation',
    year: '2026',
    clientAr: 'عرض تقني · TED X QATAR',
    clientEn: 'Flagship Showcase · TED X QATAR',
    summaryAr:
      'تصميم وتجميع محطة عمل عالية الأداء مع مسار تبريد مائي متوازن وتنظيم احترافي للكابلات لإبقاء الحرارة والضوضاء عند أدنى مستوى.',
    summaryEn:
      'Engineered high-performance liquid-cooled workstation balancing acoustic discipline, thermal headroom, and architectural cable routing.',
    detailsAr:
      'شمل المشروع دراسة توافق المعالج وبطاقة الرسوميات واللوحة الأم ومزود الطاقة لضمان استقرار كامل تحت أحمال الرندر والتصميم ثلاثي الأبعاد والألعاب بدقة 4K.',
    detailsEn:
      'Focused on end-to-end component compatibility across CPU, GPU, motherboard VRMs, and power delivery for sustained 3D rendering and 4K gaming workloads.',
    highlightsAr: [
      'تبريد مائي مزدوج المبرد مع مراقبة حرارية دقيقة',
      'هيكل زجاجي مع تدفق هواء هندسي متوازن',
      'تنظيم احترافي لمسارات الطاقة والإشارات',
    ],
    highlightsEn: [
      'Dual-radiator liquid cooling loop for sustained loads',
      'Tempered-glass chassis with balanced positive airflow',
      'Custom-routed modular power cabling',
    ],
    tags: ['Workstation', 'Liquid Cooling', '4K Gaming'],
    image: PORTFOLIO_IMAGES.heroRig,
    featured: true,
  },
  {
    id: 'rtx-graphics-architecture',
    titleAr: 'سلسلة حلول بطاقات الرسوميات الاحترافية',
    titleEn: 'Next-Gen Graphics & Rendering Series',
    category: 'hardware',
    categoryLabelAr: 'هاردوير',
    categoryLabelEn: 'Hardware',
    year: '2026',
    clientAr: 'مختبر الأداء · TED X QATAR',
    clientEn: 'Performance Line · TED X QATAR',
    summaryAr:
      'انتقاء وتقييم بطاقات الرسوميات الحديثة من فئات RTX 5060 Ti و5070 و5070 Ti لتلبية احتياجات المصممين واللاعبين المحترفين.',
    summaryEn:
      'Curated graphics architecture evaluations across RTX 5060 Ti, 5070, and 5070 Ti tiers tailored for creative studios and competitive gaming.',
    detailsAr:
      'يغطي العمل مقارنة الأداء مقابل السعر، كفاءة استهلاك الطاقة، التبريد ثلاثي المراوح، والتوافق مع منصات PCIe 5.0 وشاشات معدل التحديث العالي.',
    detailsEn:
      'Covers price-to-performance alignment, thermal acoustics across triple-fan coolers, PCIe 5.0 readiness, and high-refresh display pairing.',
    highlightsAr: [
      'مقارنات واضحة لذاكرة GDDR7 ونطاق التردد',
      'توصيات دقيقة لمزودات الطاقة المناسبة',
      'تغطية خيارات الأداء المتوسط والاحترافي',
    ],
    highlightsEn: [
      'Structured GDDR7 bandwidth and workload pairing',
      'Verified PSU headroom recommendations',
      'Balanced options from 1080p high-refresh to 4K creative',
    ],
    tags: ['GPU', 'RTX 50 Series', 'GDDR7'],
    image: PORTFOLIO_IMAGES.gpu,
  },
  {
    id: 'am5-processor-platforms',
    titleAr: 'هندسة منصات المعالجات الحديثة AM5 & Core Ultra',
    titleEn: 'AM5 & Core Ultra Compute Platforms',
    category: 'hardware',
    categoryLabelAr: 'هاردوير',
    categoryLabelEn: 'Hardware',
    year: '2025',
    clientAr: 'تجهيزات الشركات والأفراد',
    clientEn: 'Enterprise & Creator Builds',
    summaryAr:
      'إعداد معايير اختيار المعالجات متعددة الأنوية مثل AMD Ryzen 7 9700X وRyzen 5 7600X لأفضل توازن بين السرعة وكفاءة الطاقة.',
    summaryEn:
      'Selection blueprints for modern multi-core CPUs including AMD Ryzen 7 9700X and Ryzen 5 7600X optimized for responsiveness and low TDP.',
    detailsAr:
      'تركز المنهجية على مطابقة المعالج مع اللوحة الأم المناسبة وسرعات الذاكرة العشوائية DDR5 للحصول على أعلى استقرار وأداء فعلي.',
    detailsEn:
      'Emphasizes clean socket-to-motherboard pairing, VRM thermal margins, and DDR5 memory profile tuning for dependable long-term uptime.',
    highlightsAr: [
      'تحليل استهلاك الطاقة والتبريد المطلوب',
      'توافق كامل مع معماريات Zen 4 وZen 5',
      'مسارات ترقية مستقبلية واضحة',
    ],
    highlightsEn: [
      'Thermal and wattage profiling per workload tier',
      'Full compatibility planning for Zen 4 & Zen 5 platforms',
      'Clear multi-year upgrade pathways',
    ],
    tags: ['CPU', 'AMD Ryzen', 'DDR5'],
    image: PORTFOLIO_IMAGES.cpu,
  },
  {
    id: 'motherboard-integration-matrix',
    titleAr: 'تكامل اللوحات الأم ومنصات التجميع القياسية',
    titleEn: 'Motherboard & Platform Integration Blueprints',
    category: 'infrastructure',
    categoryLabelAr: 'بنية تحتية',
    categoryLabelEn: 'Infrastructure',
    year: '2025',
    clientAr: 'المشاريع التجارية والمكاتب',
    clientEn: 'Commercial & Office Deployments',
    summaryAr:
      'توحيد مواصفات اللوحات الأم ASUS PRIME وGigabyte لتسهيل التجميع الاحترافي والصيانة وتقليل وقت التوقف في البيئات التجارية.',
    summaryEn:
      'Standardized motherboard specifications across ASUS PRIME and Gigabyte chipsets to streamline deployment and long-term maintenance.',
    detailsAr:
      'تشمل الدراسة دوائر الطاقة VRM ومنافذ M.2 PCIe 5.0 والشبكات السريعة 2.5Gb Ethernet لتجهيز بيئات العمل ومقاهي الألعاب والمختبرات.',
    detailsEn:
      'Evaluates VRM cooling, dual M.2 NVMe expansion, and 2.5Gb Ethernet connectivity suited for offices, labs, and competitive gaming venues.',
    highlightsAr: [
      'توحيد قطع الغيار وسهولة الصيانة الدورية',
      'دعم منافذ التخزين والشبكات الحديثة',
      'إعدادات BIOS محسنة للاستقرار',
    ],
    highlightsEn: [
      'Simplified spare-parts and lifecycle maintenance',
      'Modern PCIe 5.0 M.2 and 2.5Gb networking readiness',
      'Stable baseline BIOS configuration profiles',
    ],
    tags: ['Motherboards', 'ASUS', 'Gigabyte'],
    image: PORTFOLIO_IMAGES.motherboard,
  },
  {
    id: 'nvme-memory-tiering',
    titleAr: 'استراتيجيات الذاكرة ووحدات التخزين فائقة السرعة',
    titleEn: 'High-Speed DDR5 Memory & NVMe Storage Tiers',
    category: 'infrastructure',
    categoryLabelAr: 'بنية تحتية',
    categoryLabelEn: 'Infrastructure',
    year: '2025',
    clientAr: 'استوديوهات المونتاج والتصميم',
    clientEn: 'Creative & Post-Production Teams',
    summaryAr:
      'تصميم توليفات DDR4/DDR5 مع وحدات NVMe M.2 بسعات 1TB و2TB لتسريع إقلاع الأنظمة ومشاريع الفيديو والنسخ الاحتياطي.',
    summaryEn:
      'Tiered memory and NVMe SSD configurations designed to eliminate loading bottlenecks for video editing, CAD, and large libraries.',
    detailsAr:
      'يغطي التصميم موازنة السعة والتردد والاستقرار الكهربائي مع الحفاظ على درجات حرارة منخفضة باستخدام المشتتات الحرارية المدمجة.',
    detailsEn:
      'Balances capacity, transfer throughput, and heatsink thermals across single- and multi-drive setups for reliable daily throughput.',
    highlightsAr: [
      'ملفات XMP/EXPO مختبرة للاستقرار',
      'توزيع ذكي بين قرص النظام وقرص المشاريع',
      'تحسين ملحوظ لسرعة قراءة وكتابة البيانات',
    ],
    highlightsEn: [
      'Stability-checked XMP/EXPO memory timings',
      'Separated OS boot and active project drive layouts',
      'Thermal-shielded M.2 endurance planning',
    ],
    tags: ['DDR5', 'NVMe SSD', 'Storage'],
    image: PORTFOLIO_IMAGES.ramStorage,
  },
  {
    id: 'tedx-digital-showcase',
    titleAr: 'الهوية الرقمية والتوسع الإقليمي — TED X QATAR',
    titleEn: 'TED X QATAR Digital Presence & Iraq Expansion',
    category: 'branding',
    categoryLabelAr: 'هوية رقمية',
    categoryLabelEn: 'Digital & Brand',
    year: '2026',
    clientAr: 'العلامة الرسمية · بغداد — الكرادة (قريباً)',
    clientEn: 'Official Brand · Baghdad Al-Karrada (Soon)',
    summaryAr:
      'بناء واجهة رقمية ثابتة فائقة السرعة ثنائية اللغة (عربي/إنجليزي) متوافقة مع GitHub Pages لعرض الهوية والأعمال وقنوات التواصل المباشرة.',
    summaryEn:
      'Crafted a fast, zero-backend bilingual static portfolio deployed for GitHub Pages showcasing identity, hardware focus, and regional expansion.',
    detailsAr:
      'اعتمد الموقع على مسارات نسبية نظيفة (Vite base ./), وتحميل محلي للصور، ودعم كامل للاتجاه من اليمين إلى اليسار RTL لضمان أداء ممتاز دون أي قاعدة بيانات.',
    detailsEn:
      'Engineered with relative Vite bundling (base: ./), ES-imported imagery, and full RTL/LTR typography for resilient static hosting without servers or databases.',
    highlightsAr: [
      'موقع ثابت 100% سريع وآمن دون خوادم أو قواعد بيانات',
      'واجهة متجاوبة بالكامل مع العربية والإنجليزية',
      'جاهز للنشر المباشر على GitHub Pages',
    ],
    highlightsEn: [
      '100% static architecture — zero backend or database',
      'Responsive Arabic RTL and English LTR experience',
      'GitHub Pages deployment pipeline with zero 404 assets',
    ],
    tags: ['Static Web', 'React', 'UI/UX'],
    image: PORTFOLIO_IMAGES.caseCooling,
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'hardware',
    titleAr: 'هندسة الحاسوب والمكونات',
    titleEn: 'Hardware & Systems Engineering',
    subtitleAr: 'تصميم التجميعات المتوازنة ودراسة التوافق الحراري والكهربائي.',
    subtitleEn: 'Balanced build engineering, thermal profiling, and compatibility validation.',
    items: [
      'Custom Workstations',
      'GPU & CPU Selection',
      'Liquid & Air Cooling',
      'PSU Load Planning',
      'NVMe & DDR5 Tuning',
      'BIOS Optimization',
    ],
  },
  {
    id: 'commercial',
    titleAr: 'التوريد والشراكات التجارية',
    titleEn: 'Sourcing & Agency Representation',
    subtitleAr: 'إدارة العلاقات التجارية وتمثيل العلامات التقنية العالمية.',
    subtitleEn: 'Commercial sourcing, brand stewardship, and regional partner coordination.',
    items: [
      'Exclusive Agency Operations',
      'Vendor Coordination',
      'Hardware Procurement',
      'Market Price Research (IQD / QAR)',
      'B2B Quotations',
      'After-Sales Advisory',
    ],
  },
  {
    id: 'web',
    titleAr: 'التقنية الرقمية وتصميم الويب',
    titleEn: 'Digital & Frontend Craft',
    subtitleAr: 'تطوير واجهات حديثة وسريعة ومتوافقة مع معايير الويب.',
    subtitleEn: 'Fast, responsive static sites with clean bilingual UX architecture.',
    items: [
      'React & TypeScript',
      'Tailwind CSS',
      'Vite Static Builds',
      'GitHub Pages Deployment',
      'Arabic RTL / English LTR',
      'UI/UX Architecture',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    titleAr: 'تصميم وبناء محطات العمل والألعاب',
    titleEn: 'Custom Workstation & Gaming Builds',
    descAr:
      'اختيار متكامل للمكونات حسب الميزانية والغرض سواء للمونتاج والتصميم ثلاثي الأبعاد أو للألعاب التنافسية بدقة عالية.',
    descEn:
      'End-to-end component planning tailored to your exact workload—from 3D rendering and video production to high-refresh gaming.',
    deliverablesAr: ['دراسة توافق كاملة', 'موازنة التبريد والطاقة', 'توصيات الترقية المستقبلية'],
    deliverablesEn: ['Compatibility validation', 'Thermal & PSU sizing', 'Upgrade path roadmap'],
  },
  {
    index: '02',
    titleAr: 'استشارات شراء مكونات الهاردوير',
    titleEn: 'Hardware Advisory & Procurement',
    descAr:
      'مقارنات واضحة ومحايدة بين بطاقات الرسوميات، المعالجات، اللوحات الأم، ووحدات التخزين لتحقيق أفضل قيمة مقابل السعر.',
    descEn:
      'Clear, practical comparisons across GPUs, CPUs, motherboards, memory, and storage to maximize real performance per budget.',
    deliverablesAr: ['قوائم مواصفات جاهزة', 'تحليل الأداء مقابل السعر', 'تقديرات سوق مرجعية'],
    deliverablesEn: ['Ready-to-order spec sheets', 'Price-to-performance analysis', 'Market pricing guidance'],
  },
  {
    index: '03',
    titleAr: 'تجهيز المكاتب والاستوديوهات',
    titleEn: 'Office & Studio Infrastructure',
    descAr:
      'توحيد مواصفات الأجهزة للمكاتب الهندسية وشركات الإنتاج ومقاهي الألعاب بما يضمن سهولة الصيانة واستمرارية العمل.',
    descEn:
      'Standardized desktop deployments for engineering offices, creative studios, and gaming venues focused on uptime and serviceability.',
    deliverablesAr: ['مواصفات قياسية موحدة', 'تخطيط الشبكات والتخزين', 'إرشادات الصيانة الدورية'],
    deliverablesEn: ['Standardized hardware specs', 'Storage & network planning', 'Maintenance guidelines'],
  },
  {
    index: '04',
    titleAr: 'الشراكات التجارية والوكالة الحصرية',
    titleEn: 'Business Partnerships & Representation',
    descAr:
      'تنسيق فرص التعاون والتوزيع والشراكات التجارية عبر قناة الوكيل الحصري لـ TED X QATAR في إطار التوسع القادم إلى بغداد — الكرادة.',
    descEn:
      'Direct commercial collaboration and distribution inquiries through the Exclusive Agent channel supporting our upcoming Baghdad, Al-Karrada expansion.',
    deliverablesAr: ['التنسيق التجاري المباشر', 'مناقشة طلبات الجملة', 'تجهيز مشاريع التوسع'],
    deliverablesEn: ['Direct executive channel', 'Bulk quotation discussions', 'Expansion collaboration'],
  },
];

export const UI_COPY = {
  ar: {
    nav: {
      about: 'نبذة عني',
      skills: 'المهارات',
      projects: 'الأعمال',
      services: 'الخدمات',
      contact: 'تواصل',
      switchLang: 'English',
    },
    hero: {
      kicker: '\u2066TED X QATAR\u2069 · بورتفوليو أعمال وحلول تقنية',
      headline: 'نبني تجارب تقنية وأنظمة حاسوب بمعايير عالمية.',
      subhead:
        'أنا محمد خليل محمد العقيدي، الوكيل الحصري لـ \u2066TED X QATAR\u2069. أعمل على تقديم حلول الهاردوير المتقدمة، محطات العمل الاحترافية، وبناء الحضور الرقمي استعداداً لافتتاح فرعنا القادم في بغداد — الكرادة.',
      primaryCta: 'تواصل معي',
      secondaryCta: 'استعراض الأعمال',
      metaLine: 'تكنولوجيا · ابتكار · أداء · بغداد — الكرادة (قريباً)',
    },
    about: {
      kicker: 'نبذة تعريفية',
      title: 'خبرة تقنية تجمع بين الهاردوير المتقدم والرؤية التجارية',
      p1: 'أركز في عملي على تحويل المتطلبات المعقدة في عالم الحاسوب والأنظمة الرقمية إلى حلول واضحة وموثوقة، سواء لمحترفي التصميم والمونتاج أو للاعبين أو للمؤسسات التجارية.',
      p2: 'من خلال علامة \u2066TED X QATAR\u2069، نسعى لتوفير معايير عالمية في انتقاء المكونات، الاستشارات التقنية، والتمثيل التجاري الاحترافي، مع التحضير حالياً لافتتاح الوكالة الحصرية في بغداد — الكرادة.',
      noteTitle: 'ملاحظة حول التوسع',
      noteDesc:
        'فرع بغداد — الكرادة قيد الإعداد حالياً؛ لم يُعلن عن موعد الافتتاح الرسمي أو عنوان شارع بعد.',
      highlights: [
        { label: 'الهوية التجارية', value: 'TED X QATAR' },
        { label: 'الصفة الرسمية', value: 'الوكيل الحصري' },
        { label: 'النطاق الإقليمي', value: 'قطر · العراق (قريباً)' },
      ],
    },
    skills: {
      kicker: 'المهارات والتقنيات',
      title: 'مجالات الخبرة والتخصص',
      subtitle: 'مزيج عملي يجمع بين هندسة مكونات الحاسوب والعمل التجاري والتقنيات الرقمية.',
    },
    brands: {
      kicker: 'منظومة العمل',
      title: 'علامات وتقنيات نعمل بها',
    },
    projects: {
      kicker: 'الأعمال المختارة',
      title: 'المشاريع والنماذج التقنية',
      subtitle: 'مجموعة منتقاة من المشاريع التقنية والتجهيزات والحلول الرقمية.',
      viewPreview: 'معاينة المشروع',
      highlightsTitle: 'أبرز المخرجات',
      inquireBtn: 'استفسر عن مشروع مشابه',
      empty: 'لا توجد أعمال ضمن هذا التصنيف حالياً.',
    },
    services: {
      kicker: 'الخدمات',
      title: 'كيف أستطيع مساعدتك؟',
      subtitle: 'خدمات واضحة وعملية للأفراد والشركات والمهتمين بالشراكات التقنية.',
    },
    contact: {
      kicker: 'التواصل المباشر',
      title: 'لنبدأ الحديث عن مشروعك أو شراكتك',
      subtitle:
        'هذا موقع ثابت بالكامل بدون قاعدة بيانات — يمكنك مراسلتي مباشرة عبر البريد الإلكتروني أو استخدام النموذج لتجهيز رسالتك وفتح برنامج البريد فوراً.',
      emailLabel: 'البريد الإلكتروني الرسمي',
      copyBtn: 'نسخ البريد',
      copiedBtn: 'تم النسخ',
      directBtn: 'إرسال بريد مباشر',
      privacyNote:
        'لا يتم تخزين أي بيانات على خادم أو قاعدة بيانات. عند الضغط على إرسال سيتم فتح تطبيق البريد لديك بالرسالة جاهزة.',
      nameLabel: 'الاسم الكامل',
      emailInputLabel: 'بريدك الإلكتروني',
      subjectLabel: 'الموضوع',
      messageLabel: 'تفاصيل الرسالة',
      messagePlaceholder: 'اكتب نبذة مختصرة عن المشروع أو الاستفسار...',
      submitBtn: 'فتح الرسالة في برنامج البريد',
      readyTitle: 'تم تجهيز رسالتك بنجاح',
      readyDesc: 'إذا لم يُفتح برنامج البريد تلقائياً، يمكنك نسخ البريد أعلاه أو الضغط على زر المراسلة المباشرة.',
    },
    footer: {
      tagline: 'نقود مستقبلك الرقمي بأحدث تقنيات العالم.',
      copyright: '© 2026 TED X QATAR · محمد خليل محمد العقيدي. جميع الحقوق محفوظة.',
      staticBadge: 'موقع ثابت متوافق مع GitHub Pages',
    },
  },
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      services: 'Services',
      contact: 'Contact',
      switchLang: 'العربية',
    },
    hero: {
      kicker: 'TED X QATAR · Technology & Hardware Portfolio',
      headline: 'Engineering High-Performance Systems & Digital Standards.',
      subhead:
        'I am Mohammed Khalil Mohammed Al-Oqaidi, Exclusive Agent for TED X QATAR. I specialize in advanced PC hardware, custom workstations, and digital presentation—preparing our upcoming agency in Baghdad, Al-Karrada.',
      primaryCta: 'Get in Touch',
      secondaryCta: 'View Selected Work',
      metaLine: 'Technology · Innovation · Performance · Baghdad, Al-Karrada (Coming Soon)',
    },
    about: {
      kicker: 'About Me',
      title: 'Bridging Hardware Precision With Regional Commercial Vision',
      p1: 'My work translates demanding computing requirements into dependable, well-balanced hardware systems for creative professionals, competitive gamers, and commercial teams.',
      p2: 'Through TED X QATAR, we champion international component standards, practical pre-sales guidance, and trustworthy representation while preparing our upcoming authorized agency in Baghdad, Al-Karrada.',
      noteTitle: 'Expansion Note',
      noteDesc:
        'The Baghdad, Al-Karrada agency is currently in preparation. No official opening date or street address has been published yet.',
      highlights: [
        { label: 'Brand', value: 'TED X QATAR' },
        { label: 'Role', value: 'Exclusive Agent' },
        { label: 'Regions', value: 'Qatar · Iraq (Soon)' },
      ],
    },
    skills: {
      kicker: 'Skills & Technologies',
      title: 'Core Areas of Expertise',
      subtitle: 'A practical blend of hardware engineering, commercial operations, and modern frontend craft.',
    },
    brands: {
      kicker: 'Ecosystem',
      title: 'Technologies & Hardware Brands',
    },
    projects: {
      kicker: 'Selected Work',
      title: 'Projects & Technical Showcases',
      subtitle: 'A curated overview of hardware architectures, workstation builds, and digital initiatives.',
      viewPreview: 'View Project',
      highlightsTitle: 'Key Highlights',
      inquireBtn: 'Inquire About Similar Work',
      empty: 'No projects match this category yet.',
    },
    services: {
      kicker: 'Services',
      title: 'How I Can Help',
      subtitle: 'Focused, practical services for individuals, studios, and business partners.',
    },
    contact: {
      kicker: 'Direct Contact',
      title: 'Let’s Discuss Your Project or Partnership',
      subtitle:
        'This is a 100% static website with no database or backend. Reach out directly by email or compose your message below to open your email client ready to send.',
      emailLabel: 'Official Contact Email',
      copyBtn: 'Copy Email',
      copiedBtn: 'Copied',
      directBtn: 'Send Direct Email',
      privacyNote:
        'No data is stored on any server or database. Submitting simply opens your preferred email app with your draft pre-filled.',
      nameLabel: 'Full Name',
      emailInputLabel: 'Your Email',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      messagePlaceholder: 'Share a brief overview of your project or inquiry...',
      submitBtn: 'Open Draft in Email App',
      readyTitle: 'Email Draft Ready',
      readyDesc: 'If your email app did not launch automatically, copy the address above or use the direct email link.',
    },
    footer: {
      tagline: 'Powering Your Digital Future.',
      copyright: '© 2026 TED X QATAR · محمد خليل محمد العقيدي. All Rights Reserved.',
      staticBadge: 'Static build optimized for GitHub Pages',
    },
  },
} as const;

export function getUiCopy(lang: Language) {
  return UI_COPY[lang];
}
