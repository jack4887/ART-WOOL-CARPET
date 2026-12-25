export type Language = 'en' | 'ar';

export const TRANSLATIONS: Record<string, Record<Language, string>> = {
  // Header & Top Announcement
  announcementText: {
    en: '🌟 SPECIAL UAE SEASONAL OFFER: FREE WHITE-GLOVE CARPET DELIVERY ON ALL ORDERS OVER AED 2,000',
    ar: '🌟 عرض خاص في الإمارات: توصيل مجاني مع التركيب لجميع الطلبات التي تتجاوز 2,000 درهم'
  },
  home: { en: 'HOME', ar: 'الرئيسية' },
  aboutUs: { en: 'About Us', ar: 'من نحن' },
  contactUs: { en: 'Contact Us', ar: 'اتصل بنا' },
  helpFaq: { en: 'Help / FAQ', ar: 'الأسئلة الشائعة' },
  allCarpets: { en: 'All Carpets Catalog', ar: 'جميع السجاد' },
  cart: { en: 'Cart', ar: 'سلة التسوق' },
  wishlist: { en: 'Wishlist', ar: 'المفضلة' },
  compare: { en: 'Compare', ar: 'مقارنة' },
  searchPlaceholder: { en: 'Search 500+ Persian, Turkish & Ghazni carpets...', ar: 'ابحث في أكثر من 500 سجاد إيراني وتركي وغزني...' },
  adminErp: { en: 'Admin ERP Portal', ar: 'بوابة الإدارة' },
  storefront: { en: 'Storefront', ar: 'المتجر الرئيسي' },
  hotline: { en: 'Hotline', ar: 'الخط الساخن' },
  aedOnly: { en: 'AED Currency (د.إ)', ar: 'العملة: درهم إماراتي (د.إ)' },

  // Hero Section
  heroTitle1: { en: 'Royal Hand-Knotted Persian & Silk Masterpieces', ar: 'تحف السجاد الإيراني والحريري المشغول يدوياً' },
  heroSubtitle1: { en: 'Authentic 100% New Zealand Wool & Ghazni Fleeces. Direct from master weavers to Dubai showrooms.', ar: 'صوف نيوزيلندي وغزني أصلية 100%. مباشرة من المنسوجات إلى معارض دبي.' },
  heroTitle2: { en: 'Bespoke Custom Carpet Weaving & Sizing', ar: 'حياكة السجاد المخصص حسب الطلب والأبعاد' },
  heroSubtitle2: { en: 'Custom dimensions up to 20×30 ft crafted for luxury villas, royal palaces, and hotel suites.', ar: 'أبعاد مخصصة تصل إلى 20×30 قدم للفيلا الفاخرة والقصور والأجنحة الفندقية.' },
  exploreCatalog: { en: 'Explore Masterpiece Catalog', ar: 'استكشف كتالوج السجاد' },
  customCarpetOrder: { en: 'Custom Carpet Order', ar: 'طلب سجاد مخصص' },

  // Filters & Categories
  categories: { en: 'Categories', ar: 'الفئات' },
  allCategories: { en: 'All Categories', ar: 'جميع الفئات' },
  persianCarpets: { en: 'Persian Carpets', ar: 'سجاد إيراني (شيرازي)' },
  turkishCarpets: { en: 'Turkish Carpets', ar: 'سجاد تركي (أنادولي)' },
  woolCarpets: { en: 'Wool Carpets', ar: 'سجاد صوف طبيعي' },
  modernCarpets: { en: 'Modern Carpets', ar: 'سجاد حديث ومعاصر' },
  prayerCarpets: { en: 'Prayer Carpets', ar: 'سجاد المحراب والصلاة' },
  officeCarpets: { en: 'Office Carpets', ar: 'سجاد مكاتب وفاخر' },
  kidsCarpets: { en: 'Kids Carpets', ar: 'سجاد غرف الأطفال' },
  outdoorCarpets: { en: 'Outdoor Carpets', ar: 'سجاد خارجي ومقاوم' },

  // Subcategories
  tabrizSilk: { en: 'Tabriz Silk', ar: 'حرير تباريز' },
  isfahanWool: { en: 'Isfahan Wool', ar: 'صوف أصفهان' },
  kashanMasterpiece: { en: 'Kashan Masterpiece', ar: 'تحف كاشان' },
  antiqueVintage: { en: 'Antique Vintage', ar: 'أنتيك كلاسيكي' },
  herekeSilk: { en: 'Hereke Silk', ar: 'حرير هيريكي' },
  usakeGeometric: { en: 'Usak Geometric', ar: 'عشاق هندسي' },
  ghazniSpun: { en: 'Ghazni Hand-Spun', ar: 'صوف غزني غزل يدوي' },
  kilimFlatweave: { en: 'Kilim Flatweave', ar: 'كليم نسيج مسطح' },

  // Filter Bar
  searchFilter: { en: 'Search Search Query', ar: 'البحث' },
  materialFilter: { en: 'Material', ar: 'خامة الصنع' },
  originFilter: { en: 'Origin', ar: 'بلد المنشأ' },
  weavingMethod: { en: 'Weaving Method', ar: 'طريقة الحياكة' },
  colorFilter: { en: 'Color Palette', ar: 'درجة اللون' },
  sizeFilter: { en: 'Size Dimensions', ar: 'الأبعاد والمقاس' },
  priceRange: { en: 'Price Range (AED)', ar: 'نطاق السعر (درهم)' },
  inStockOnly: { en: 'In-Stock Only', ar: 'المتوفر في المخزن فقط' },
  resetFilters: { en: 'Reset All Filters', ar: 'إعادة ضبط الفلاتر' },
  sortBy: { en: 'Sort By', ar: 'ترتيب حسب' },
  sortRecommended: { en: 'Recommended Masterpieces', ar: 'الأكثر توصية' },
  sortPriceLowHigh: { en: 'Price: Low to High', ar: 'السعر: من الأقل إلى الأعلى' },
  sortPriceHighLow: { en: 'Price: High to Low', ar: 'السعر: من الأعلى إلى الأقل' },
  sortNewest: { en: 'Newest Arrivals', ar: 'أحدث التشكيلات' },

  // Product Card & Actions
  addToCart: { en: 'Add to Cart', ar: 'أضف إلى السلة' },
  buyNow: { en: 'Buy Now', ar: 'اشترِ الآن' },
  quickView: { en: 'Quick View', ar: 'معاينة سريعة' },
  viewDetails: { en: 'View Details', ar: 'عرض التفاصيل' },
  roomVisualizer: { en: 'AR Room Visualizer', ar: 'المعاينة في الغرفة' },
  inStock: { en: 'In Stock (Dubai Warehouse)', ar: 'متوفر في مخزن دبي' },
  outOfStock: { en: 'Out of Stock', ar: 'غير متوفر حالياً' },
  knotsPerSqIn: { en: 'KPSI Knot Density', ar: 'كثافة العقد لكل بوصة' },
  craftsmanship: { en: 'Masterwork Craft', ar: 'حرفية يدوية' },
  origin: { en: 'Origin', ar: 'المنشأ' },
  freeDeliveryUae: { en: 'Free White-Glove Delivery in UAE', ar: 'توصيل مجاني وتركيب في الإمارات' },
  authenticityGuaranteed: { en: '100% Authentic Hand-Knotted Certificate', ar: 'شهادة أصالة معتمدة 100%' },

  // Sections Titles
  rugAreasTitle: { en: 'Perfect Rugs For Each Area', ar: 'السجاد المثالي لكل مساحة وغرفة' },
  rugAreasSubtitle: { en: 'Discover hand-knotted and luxury wool carpets tailored to the architecture of your home.', ar: 'اكتشف السجاد المشغول يدوياً والصوف الفاخر المصمم خصيصاً لقصورك وغرفك.' },
  rugColorsTitle: { en: 'Color Guide Collections', ar: 'مجموعات دليلك للألوان' },
  rugColorsSubtitle: { en: 'Explore hand-dyed wool carpets categorized by harmonious interior color palettes.', ar: 'استكشف السجاد المصبوغ يدوياً المصنف حسب تناسق ألوان الديكور الداخلي.' },
  journalTitle: { en: 'Artisan Carpet Journal & Guides', ar: 'دليل ومجلة السجاد الفاخر' },
  journalSubtitle: { en: 'Expert advice on carpet weaving heritage, maintenance, and interior styling.', ar: 'نصائح الخبراء حول تراث حياكة السجاد والصيانة والتنسيق الداخلي.' },
  reviewsTitle: { en: 'Verified Google & Showroom Reviews', ar: 'تقييمات العملاء المعتمدة على جوجل' },
  reviewsSubtitle: { en: 'Real experiences from villa owners, interior designers, and royal collectors in Dubai.', ar: 'تجارب حقيقية من أصحاب الفلل ومصممي الديكور في دبي والإمارات.' },

  // Room Categories
  livingRoom: { en: 'Living Room Lounge', ar: 'صالة المعيشة الرئيسية' },
  masterBedroom: { en: 'Master Bedroom Sanctuary', ar: 'غرفة النوم الرئيسية' },
  diningRoom: { en: 'Dining Room Enclosure', ar: 'غرفة الطعام المليكة' },
  foyerRunner: { en: 'Foyer & Hallway Runner', ar: 'الممر والمدخل الرئيسي' },
  homeOffice: { en: 'Executive Home Office', ar: 'المكتب المنزلي الفاخر' },

  // Color Collections
  sapphireBlue: { en: 'Sapphire & Indigo Blue', ar: 'الأزرق الياقوتي والنيلجي' },
  ghazniCrimson: { en: 'Ghazni Crimson & Rust', ar: 'الأحمر الغزني والقرمزي' },
  oatmealNeutral: { en: 'Oatmeal & Ivory Neutrals', ar: 'العاجي والبيج الهادئ' },
  sageBotanical: { en: 'Sage Green & Botanical', ar: 'الأخضر الزيتي والنباتي' },

  // Cart & Checkout
  shoppingCart: { en: 'Shopping Cart', ar: 'سلة المشتريات' },
  cartEmpty: { en: 'Your shopping cart is currently empty.', ar: 'سلة المشتريات فارغة حالياً.' },
  subtotal: { en: 'Subtotal', ar: 'المجموع الفرعي' },
  vatInfo: { en: 'Includes 5% UAE VAT', ar: 'شامل 5% ضريبة القيمة المضافة' },
  checkoutNow: { en: 'Proceed to Checkout', ar: 'المتابعة لإتمام الدفع' },
  customPadding: { en: 'Add Premium Felt Under-Padding (+AED 150)', ar: 'إضافة بطانة شعرية فاخرة تحت السجاد (+150 درهم)' },

  // Checkout Page
  checkoutTitle: { en: 'Luxury Express Checkout', ar: 'إتمام الطلب السريع' },
  billingDetails: { en: 'Customer & Shipping Details', ar: 'بيانات العميل وعنوان التوصيل' },
  fullName: { en: 'Full Name *', ar: 'الاسم الكامل *' },
  emailAddress: { en: 'Email Address *', ar: 'البريد الإلكتروني *' },
  phoneNumber: { en: 'Phone / WhatsApp Number *', ar: 'رقم الهاتف / الواتساب *' },
  streetAddress: { en: 'Delivery Address / Villa Number *', ar: 'عنوان التوصيل / رقم الفيلا *' },
  cityEmirate: { en: 'Emirate / City *', ar: 'الإمارة / المدينة *' },
  dubai: { en: 'Dubai', ar: 'دبي' },
  abuDhabi: { en: 'Abu Dhabi', ar: 'أبوظبي' },
  sharjah: { en: 'Sharjah', ar: 'الشارقة' },
  ajman: { en: 'Ajman', ar: 'عجمان' },
  rasAlKhaimah: { en: 'Ras Al Khaimah', ar: 'رأس الخيمة' },
  fujairah: { en: 'Fujairah', ar: 'الفجيرة' },
  alAin: { en: 'Al Ain', ar: 'العين' },
  paymentMethod: { en: 'Select Payment Method', ar: 'اختر طريقة الدفع' },
  creditCard: { en: 'Credit / Debit Card (Visa, Mastercard)', ar: 'بطاقة ائتمان / خصم (فيزا، ماستركارد)' },
  cashOnDelivery: { en: 'Cash / Card on Delivery (UAE Only)', ar: 'الدفع نقداً أو بالبطاقة عند الاستلام (داخل الإمارات)' },
  applePay: { en: 'Apple Pay Direct', ar: 'آبل باي Direct' },
  tabbyInstallment: { en: 'Tabby: 4 Interest-Free Monthly Payments', ar: 'تابي: 4 أقساط شهرية بدون فوائد' },
  placeOrder: { en: 'Confirm Order & Pay', ar: 'تأكيد الطلب والدفع' },
  orderSuccessTitle: { en: 'Thank You! Your Carpet Order Is Confirmed', ar: 'شكراً لك! تم تأكيد طلب السجاد بنجاح' },

  // Order Tracking Modal
  orderTracking: { en: 'Order Tracking System', ar: 'تتبع حالة الطلب' },
  orderNumberPlaceholder: { en: 'Enter Order Number (e.g. AWC-8849)', ar: 'أدخل رقم الطلب (مثال: AWC-8849)' },
  trackOrderBtn: { en: 'Track Order Status', ar: 'تتبع حالة الشحنة' },

  // Wholesale Portal
  wholesaleTitle: { en: 'B2B Interior Designer & Wholesale Portal', ar: 'بوابة المهندسين وتجار الجملة' },
  wholesaleSubtitle: { en: 'Special trade pricing, tax invoices, and bulk custom weaving for interior design studios.', ar: 'أسعار خاصة للمصممين، فواتير ضريبية، وحياكة مخصصة للمشاريع.' },

  // Custom Carpet Order Modal
  customCarpetTitle: { en: 'Bespoke Custom Carpet Weaving', ar: 'طلب حياكة سجاد مخصص' },
  customCarpetDesc: { en: 'Design your dream rug with custom dimensions, yarn density, and dye colors.', ar: 'صمم سجادتك الخيالية بجميع المقاسات ودرجات الألوان المطلوبة.' },

  // About Us Modal
  aboutUsTitle: { en: 'About Art Wool Carpet', ar: 'عن شركة آرت وول كربت' },
  aboutUsText: { en: 'Hand-knotted Persian, Turkish, and Ghazni wool carpet specialists with Dubai showrooms and global loom access.', ar: 'متخصصون في السجاد الإيراني والتركي والغزني المنسوج يدوياً مع معرض رئيسي في دبي.' },

  // Contact Us Modal
  contactUsTitle: { en: 'Contact Showroom & Concierge', ar: 'اتصل بالمعرض وخدمة العملاء' },
  showroomAddressLabel: { en: 'Dubai Showroom Address', ar: 'عنوان المعرض في دبي' },
  addressValue: { en: 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai', ar: 'آي تي بلازا - الطابق الأول - محل F31 - واحة دبي للسيليكون - دبي' },
  phoneLabel: { en: 'Hotline & WhatsApp Phone', ar: 'الهاتف والواتساب' },
  phoneValue: { en: '055 407 8652', ar: '055 407 8652' },

  // Help Modal
  helpFaqTitle: { en: 'Help Center & Sizing FAQ', ar: 'مركز المساعدة والأسئلة الشائعة' },

  // Footer & Footer Branding
  footerBrandDesc: {
    en: 'Art Wool Carpet provides a luxury carpet shopping experience paired with pure New Zealand wool, hand-knotted silk Persian masterworks, custom loom sizes, and multi-warehouse supply chain operations.',
    ar: 'توفر شركة آرت وول كربت تجربة تسوق سجاد فاخرة تجمع بين الصوف النيوزيلندي النقي، وتحف السجاد الإيراني الحريري المشغولة يدوياً، مع أبعاد مخصصة وسلسلة توريد متكاملة.'
  },
  certifiedAuthentic: { en: '100% Certified Authentic Handmade Carpets', ar: 'سجاد يدوي أصلي معتمد 100%' },
  carpetCollections: { en: 'Carpet Collections', ar: 'مجموعات السجاد' },
  b2bCustomerPortal: { en: 'B2B & Customer Portal', ar: 'بوابة الشركات والعملاء' },
  customCarpetCalc: { en: 'Custom Carpet Calculator (Area L x W)', ar: 'حاسبة السجاد المخصص (الأبعاد الطول × العرض)' },
  wholesaleHotelPricing: { en: 'Wholesale / Hotel / B2B Pricing', ar: 'أسعار الجملة والفنادق والمشاريع' },
  orderTrackingSys: { en: 'Order Tracking System', ar: 'نظام تتبع حالة الشحنة' },
  showroomAndContact: { en: 'Showroom & Contact', ar: 'المعرض والتواصل' },
  phoneLabelText: { en: 'Phone:', ar: 'الهاتف:' },
  copyrightNotice: { en: '© 2026 Art Wool Carpet. All rights reserved.', ar: '© 2026 آرت وول كربت. جميع الحقوق محفوظة.' },
  developedBy: { en: 'Prepared & Developed by', ar: 'إعداد وتطوير' },

  // Header Quick Buttons
  customQuote: { en: 'Custom Quote', ar: 'طلب تسعيرة' },
  wholesaleB2b: { en: 'Wholesale / B2B', ar: 'جملة / B2B' },
  trackOrder: { en: 'Track Order', ar: 'تتبع الطلب' },
  compareCarpets: { en: 'Compare Carpets', ar: 'مقارنة السجاد' },
  viewSavedWishlist: { en: 'View Saved Wishlist', ar: 'المفضلة المحفوظة' },
  viewCart: { en: 'View Shopping Cart', ar: 'عرض سلة التسوق' },
  searchResultsFor: { en: 'Search Results', ar: 'نتائج البحث' },
  noCarpetsFound: { en: 'No carpets found matching search query', ar: 'لم يتم العثور على سجاد يطابق بحثك' },
  viewAllResults: { en: 'View All Results', ar: 'عرض جميع النتائج' },
  adminErpPlatform: { en: 'Admin ERP Platform', ar: 'بوابة الإدارة ERP' },
  viewStorefront: { en: 'View Storefront', ar: 'عرض المتجر' },

  // General Buttons & Utility
  close: { en: 'Close', ar: 'إغلاق' },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  save: { en: 'Save', ar: 'حفظ' },
  submit: { en: 'Submit Request', ar: 'إرسال الطلب' },
  readArticle: { en: 'Read Full Article', ar: 'قراءة المقال كاملاً' },
  whatsappInquiry: { en: 'Ask on WhatsApp', ar: 'استفسار عبر الواتساب' },
  currencyAed: { en: 'AED', ar: 'درهم' },
  aedSymbol: { en: 'AED ', ar: 'د.إ ' }
};

export function t(key: string, lang: Language = 'en'): string {
  if (TRANSLATIONS[key] && TRANSLATIONS[key][lang]) {
    return TRANSLATIONS[key][lang];
  }
  if (TRANSLATIONS[key] && TRANSLATIONS[key]['en']) {
    return TRANSLATIONS[key]['en'];
  }
  return key;
}

export function translateCategory(category: string, lang: Language): string {
  if (lang === 'en') return category;
  const map: Record<string, string> = {
    'All': 'جميع السجاد',
    'Persian Carpets': 'سجاد إيراني (شيرازي)',
    'Turkish Carpets': 'سجاد تركي (أنادولي)',
    'Wool Carpets': 'سجاد صوف طبيعي',
    'Modern Carpets': 'سجاد حديث ومعاصر',
    'Prayer Carpets': 'سجاد المحراب والصلاة',
    'Office Carpets': 'سجاد مكاتب وفاخر',
    'Kids Carpets': 'سجاد غرف الأطفال',
    'Outdoor Carpets': 'سجاد خارجي ومقاوم'
  };
  return map[category] || category;
}

export function translateWeavingMethod(method: string, lang: Language): string {
  if (lang === 'en') return method;
  const map: Record<string, string> = {
    'Handmade': 'مشغول يدوياً',
    'Hand-Knotted': 'عقد يدوية فاخرة',
    'Hand-Tufted': 'تفتين يدوية',
    'Machine-Made': 'حياكة آلي',
    'Flat-Weave': 'نسيج مسطح (كليم)'
  };
  return map[method] || method;
}

export function translateMaterial(material: string, lang: Language): string {
  if (lang === 'en') return material;
  const map: Record<string, string> = {
    '100% New Zealand Wool': 'صوف نيوزيلندي 100%',
    'Natural Ghazni Wool': 'صوف غزني طبيعي',
    'Silk Blend': 'مزيج صوف وحرير',
    'Bamboo Silk': 'حرير البامبو الخالص',
    'Organic Fleece': 'صوف عضوي طبيعي',
    'All': 'جميع الخامات'
  };
  return map[material] || material;
}

export function translateOrigin(origin: string, lang: Language): string {
  if (lang === 'en') return origin;
  const map: Record<string, string> = {
    'Tabriz, Iran': 'تباريز، إران',
    'Isfahan, Iran': 'أصفهان، إران',
    'Kashan, Iran': 'كاشان، إران',
    'Gaziantep, Turkey': 'غازي عنتاب، تركيا',
    'Hereke, Turkey': 'هيريكي، تركيا',
    'Ghazni, Afghanistan': 'غزني، أفغانستان',
    'Bhadohi, India': 'بهادوهي، الهند',
    'All': 'جميع البلدان'
  };
  return map[origin] || origin;
}

export function translateSubcategory(subcategory: string, lang: Language): string {
  if (lang === 'en') return subcategory;
  const map: Record<string, string> = {
    'Tabriz Silk': 'حرير تباريز الملكي',
    'Isfahan Wool': 'صوف أصفهان الفاخر',
    'Kashan Masterpiece': 'تحفة كاشان اليدوية',
    'Antique Vintage': 'أنتيك كلاسيكي قديم',
    'Anatolian Rugs': 'سجاد الأناضول العريق',
    'Gaziantep Machine-Made': 'غازي عنتاب آلي',
    'Oushak Tribal': 'عشاق قبائلي فريد',
    'Kilim Flatweave': 'كليم نسيج مسطح',
    'New Zealand Fleece': 'صوف نيوزيلندي فاخر',
    'Ghazni Hand-Spun': 'صوف غزني غزل يدوي',
    'Plush Tufted': 'تفتين بيلوش ناعم',
    'Organic Un-dyed': 'صوف عضوي طبيعي بدون صبغة',
    'Abstract Waves': 'أمواج تجريدية معاصرة',
    'Viscose Metallic': 'فيسكوز حريري معدني',
    'Geometric Lines': 'خطوط هندسية حديثة',
    'Minimalist Tone': 'أسلوب بسيط هادئ',
    'Orthopedic Velvet': 'مخمل مريح للصلاة',
    'Single Mihrab': 'محراب فردي فاخر',
    'Mosque Continuous Roll': 'رول مسجد متصل',
    'Majlis Set': 'طقم مجلس عربي',
    'Executive Tiles': 'بلاط مكاتب كبار الشخصيات',
    'Commercial Loops': 'حلقات تجارية عالية التحمل',
    'WeatherShield Outdoor': 'مقاوم للعوامل الجوية',
    'Patio Deck': 'للجلسات والحدائق الخارجية',
    'Washable Nursery': 'قابل للغسل لغرف الأطفال',
    'Safari Adventure': 'مغامرات الأطفال',
    'Hypoallergenic Soft': 'ناعم ضد الحساسية',
    'Hand-Knotted Silk & Wool': 'حرير وصوف مشغول يدوياً',
    'Handmade Vintage Wool': 'صوف معتق مشغول يدوياً',
    'Hand-Tufted Plush': 'تفتين يدوي ناعم',
    'All': 'جميع الأقسام الفرعية'
  };
  return map[subcategory] || subcategory;
}

export function translateProductName(product: { name: string; nameAr?: string }, lang: Language): string {
  if (lang === 'ar' && product.nameAr) {
    return product.nameAr;
  }
  return product.name;
}

export function translateColorGuideTitle(title: string, lang: Language): string {
  if (lang === 'en') return title;
  const map: Record<string, string> = {
    'Oatmeal & Ivory Earth Neutrals': 'ألوان محايدة عاجية وترابية هادئة',
    'Ghazni Crimson & Persian Ruby Heritage': 'تراث القرمزي الغزني والياقوت الفارسي',
    'Royal Sapphire & Celestial Blue Palette': 'مجموعة الياقوت الأزرق الملكي والسماوي',
    'Emerald Oasis & Sage Botanical Weaves': 'حياكة الزمرد والزيتي النباتي'
  };
  return map[title] || title;
}

export function translateColorGuideDesc(desc: string, lang: Language): string {
  if (lang === 'en') return desc;
  const map: Record<string, string> = {
    'Undyed natural sheep wool and unbleached silk highlights for warm, minimalist villa aesthetics.': 'صوف غنم طبيعي غير مصبوغ مع لمسات حريرية لإضفاء الدفء والرقي على الفلل.',
    'Traditional pomegranate dye extracted using century-old recipes for rich, opulent dining and salon areas.': 'صبغة الرمان التقليدية المستخرجة بوصفات عريقة لصالونات الطعام والمجالس الفاخرة.',
    'Hand-dyed indigo & lapis lazuli tones that create serene, timeless luxury in contemporary living spaces': 'درجات النيلجي واللازورد المصبوغة يدوياً لإنشاء فخامة هادئة وخالدة في الصالونات.',
    'Rich botanical greens and muted sage tones reflecting royal palace gardens and zen courtyards.': 'ألوان خضراء نباتية غنية تعكس حدائق القصور الملكية والأفنية الفاخرة.'
  };
  return map[desc] || desc;
}

export function translateRugColorTitle(title: string, lang: Language): string {
  if (lang === 'en') return title;
  const map: Record<string, string> = {
    'Ivory & Cream': 'عاجي وكريمي',
    'Ruby Red': 'أحمر ياقوتي',
    'Sapphire Blue': 'أزرق ياقوتي',
    'Emerald Green': 'أخضر زمردي',
    'Gold & Ochre': 'ذهبي وأصفر',
    'Charcoal & Slate': 'رمادي وفحمي',
    'Terracotta & Rust': 'قرمزي ونحاسي',
    'Pastel Blush': 'وردي فاتح'
  };
  return map[title] || title;
}

export function translateRugAreaTitle(title: string, lang: Language): string {
  if (lang === 'en') return title;
  const map: Record<string, string> = {
    'Runner (2.5 x 10 ft)': 'رنر ممر (2.5 × 10 قدم)',
    'Small Bedside (2 x 3 ft)': 'جانب السرير (2 × 3 قدم)',
    'Accent Chair (3 x 5 ft)': 'كرسي مفرد (3 × 5 قدم)',
    'Compact Living (4 x 6 ft)': 'معيشة مدمجة (4 × 6 قدم)',
    'Standard Living (5 x 7 ft)': 'معيشة قياسية (5 × 7 قدم)',
    'Medium Lounge (6 x 9 ft)': 'صالة متوسطة (6 × 9 قدم)',
    'Large Villa Salon (8 x 10 ft)': 'صالون فيلا كبير (8 × 10 قدم)',
    'Grand Palace Room (9 x 12 ft)': 'قاعة قصر ملكية (9 × 12 قدم)',
    'Majestic Hall (10 x 14 ft)': 'قاعة مهيبة (10 × 14 قدم)',
    'Round Medallion (6 ft Round)': 'دائري ميدالية (6 قدم)'
  };
  return map[title] || title;
}

export function translateRoomAreaTitle(title: string, lang: Language): string {
  if (lang === 'en') return title;
  const map: Record<string, string> = {
    'Living Room Lounge': 'صالة المعيشة الرئيسية',
    'Master Bedroom Sanctuary': 'غرفة النوم الرئيسية',
    'Dining Room Enclosure': 'غرفة الطعام الملكية',
    'Foyer & Hallway Runner': 'الممر والمدخل الرئيسي',
    'Executive Home Office': 'المكتب المنزلي الفاخر'
  };
  return map[title] || title;
}

export function translateRoomAreaDesc(desc: string, lang: Language): string {
  if (lang === 'en') return desc;
  const map: Record<string, string> = {
    'Anchors seating arrangements with all sofa front legs resting comfortably on the carpet.': 'يحدد جلسة الصالون بحيث تستقر الأرجل الأمامية للكنب براحة تامّة فوق السجادة.',
    'Extends 24-36 inches beyond all bed sides for a warm, opulent step down each morning.': 'يمتد بمقدار 24-36 بوصة حول أطراف السرير لمنح ملمس دافئ وفاخر كل صباح.',
    'Allows dining chairs to remain fully on the carpet pile even when pulled out for guests.': 'يسمح لكراسي الطعام بالبقاء كاملة فوق السجادة حتى عند سحبها للضيوف.',
    'Creates a grand entrance statement protecting marble floors in high-traffic corridors.': 'يصنع انطباعاً راقياً في المدخل الرئيسي مع حماية الأرضيات الرخامية.',
    'Frames executive desk and conference seating with sound-dampening high density pile.': 'يحيط بالمكتب الفاخر مع توفير عزل صوتي عالي الجودة بفضل الصوف الكثيف.'
  };
  return map[desc] || desc;
}

export function translateRoomAreaAdvice(advice: string, lang: Language): string {
  if (lang === 'en') return advice;
  const map: Record<string, string> = {
    'Leave 12-18 inches of exposed hardwood or marble floor around room perimeters.': 'اترك مسافة 12-18 بوصة من الرخام أو الخشب المكشوف حول أطراف الغرفة.',
    'Position 8x10 or 9x12 rug under bottom two-thirds of king or queen bed.': 'ضع سجادة 8×10 أو 9×12 تحت ثلثي السرير الكبير.',
    'Add 36 inches on all 4 sides of dining table dimensions for comfortable chair movement.': 'أضف 36 بوصة على أبعاد طاولة الطعام لحرية تحريك الكراسي.',
    'Select high-KPSI dense weave or flatweave kilim to prevent door clearance dragging.': 'اختر حياكة كثيفة عالية العقد لتجنب احتكاك الأبواب بالسجاد.',
    'Low pile 100% wool ensures smooth office chair wheel rolling without snagging.': 'صوف منخفض الوبر يضمن سهولة تحريك كراسي المكتب دون عوائق.'
  };
  return map[advice] || advice;
}

export function translateBadge(badge: string, lang: Language): string {
  if (lang === 'en') return badge;
  const map: Record<string, string> = {
    'Most Popular Size': 'المقاس الأكثر طلباً',
    'Royal Suite Choice': 'اختيار الأجنحة الملكية',
    'Grand Dining': 'طعام فاخر',
    'Entryway Elegance': 'فخامة المدخل',
    'Executive Luxury': 'فخامة تنفيذية'
  };
  return map[badge] || badge;
}

export function translateProductDescription(product: { description: string; descriptionAr?: string; shortDescription?: string }, lang: Language): string {
  if (lang === 'ar') {
    if (product.descriptionAr) return product.descriptionAr;
    const map: Record<string, string> = {
      'Exquisite hand-knotted Tabriz carpet crafted with pure Ghazni wool and natural silk highlights.': 'سجادة تباريز يدويّة فاخرة مصنعة من الصوف الغزني الصافي والحرير الطبيعي.',
      'Authentic Turkish Anatolian rug with washed vintage patina and geometric tribal motifs.': 'سجادة أنادولية تركية عريقة بلمسة معتقة مغسولة بالماء الجبلي ونقوش قبائلية.',
      'The Royal Tabriz Masterpiece represents the pinnacle of Persian carpet craftsmanship. Woven by master artisans in Tabriz over 14 months, this rug features a floral medallion centerpiece embedded in deep ruby red and soft gold silk accents. Ideal for majestic grand living rooms and executive reception halls.': 'تمثل شاهكار تباريز الملكية قمة الحرفية في السجاد الإيراني اليدوي. حيكت بأيدي كبار الحرفيين في تباريز على مدار 14 شهراً من الصوف الغزني النقي والتطعيمات الحريرية الذهبية.',
      'Directly sourced from Gaziantep weaving workshops, the Anatolian Sultan Rug embodies centuries of Turkish textile art. Washed with natural mountain springs for an understated distressed vintage look that complements both modern minimalism and classical interiors.': 'منسوجة ومجلوبة مباشرة من ورش غازي عنتاب العريقة، تجسد سجادة الأناضول السلطانية قروناً من فن المنسوجات التركية. مغسولة بمياه الينابيع الجبلية لمنح مظهر عتيق راقٍ يناسب الفلل المعاصرة والكلاسيكية.'
    };
    if (map[product.description]) return map[product.description];
    if (product.shortDescription && map[product.shortDescription]) return map[product.shortDescription];
  }
  return product.description;
}



