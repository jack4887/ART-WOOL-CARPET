import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  Warehouse,
  Customer,
  Order,
  CustomCarpetRequest,
  Supplier,
  AuditLog,
  PurchaseOrder,
  AdminNotification,
  SentMessageLog,
  PaymentReceipt,
  SiteSettings,
  PaymentGatewayConfig,
  HeroSlide,
  CategoryEntity,
  BrandEntity,
  WeavingTypeEntity,
  ColorPaletteEntity
} from '../types';
import {
  INITIAL_PRODUCTS,
  INITIAL_WAREHOUSES,
  INITIAL_CUSTOMERS,
  INITIAL_ORDERS,
  INITIAL_QUOTATIONS,
  INITIAL_SUPPLIERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_CATEGORIES,
  INITIAL_BRANDS,
  INITIAL_WEAVING_TYPES,
  INITIAL_COLOR_PALETTES
} from '../data/mockData';

const INITIAL_RECEIPTS: PaymentReceipt[] = [
  {
    id: 'rec-001',
    receiptNumber: 'REC-2026-0811',
    orderId: 'ord-8801',
    orderNumber: 'AWC-2026-8801',
    customerName: 'Sheikh Khalid Al-Qasimi',
    customerEmail: 'khalid.qasimi@royalpalace.ae',
    customerPhone: '+971 50 112 3456',
    subtotalAED: 18500,
    vatAED: 925,
    amountAED: 19425,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    issuedDate: '2026-08-09T08:00:00Z',
    trnNumber: '1004829100003',
    receivedBy: 'System ERP Accountant',
    notes: 'Official UAE VAT 5% tax invoice receipt for Royal Tabriz Persian Silk Carpet.',
    itemsSummary: [
      { name: 'Royal Tabriz Silk & Wool Persian Carpet (8 × 10 ft)', qty: 2, totalAED: 18500 }
    ]
  },
  {
    id: 'rec-002',
    receiptNumber: 'REC-2026-0812',
    orderId: 'ord-8802',
    orderNumber: 'AWC-2026-8802',
    customerName: 'Burj Al Arab Design Procurement',
    customerEmail: 'procurement@jumeirah.com',
    customerPhone: '+971 4 301 7777',
    subtotalAED: 12400,
    vatAED: 620,
    amountAED: 13020,
    paymentMethod: 'Bank Transfer',
    paymentStatus: 'Paid',
    issuedDate: '2026-08-08T10:30:00Z',
    trnNumber: '1004829100003',
    receivedBy: 'Migdigit ERP Admin',
    notes: 'Suite renovation carpets custom loom order.',
    itemsSummary: [
      { name: 'Anatolian Sultan Vintage Turkish Wool Rug (9 × 12 ft)', qty: 3, totalAED: 12400 }
    ]
  }
];

const INITIAL_SITE_SETTINGS: SiteSettings = {
  announcementText: '🌟 SPECIAL UAE SEASONAL OFFER: FREE WHITE-GLOVE CARPET DELIVERY ON ALL ORDERS OVER AED 2,000',
  hotlinePhone: '055 407 8652',
  whatsappNumber: '055 407 8652',
  supportEmail: 'info@artwoolcarpet.ae',
  showroomAddress: 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai',
  freeShippingThresholdAED: 2000,
  vatPercentage: 5,
  trnNumber: '1004829100003',
  heroSlides: [
    {
      id: 'slide-1',
      title: 'Imperial Tabriz & Ghazni Wool Collection',
      subtitle: 'HAND-KNOTTED LUXURY CARPETS FOR ELEGANT HOMES',
      desc: 'Discover hand-knotted silk and high-altitude wool masterworks crafted by heritage artisans.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      badge: 'Royal Persian Heritage',
      categoryTarget: 'Persian Carpets'
    },
    {
      id: 'slide-2',
      title: 'Vintage Anatolian & Turkish Silk Weaves',
      subtitle: 'HISTORIC PATINA MEETS CONTEMPORARY INTERIORS',
      desc: 'Washed with natural mineral springs for timeless character and supreme underfoot texture.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      badge: 'Turkish Ottoman Collection',
      categoryTarget: 'Turkish Carpets'
    },
    {
      id: 'slide-3',
      title: 'Custom Fitted & Wall-to-Wall Wool Carpeting',
      subtitle: 'CALCULATE EXACT SQ FT / SQ M PRICES FOR ANY ROOM',
      desc: 'Enter custom length & width to receive instant pricing and custom loom production.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
      badge: 'Custom Sizing & B2B Service',
      isCustomSlide: true
    }
  ],
  bottomBanners: [
    {
      id: 'banner-bottom-1',
      title: 'Royal White-Glove Installation & Trial Service',
      titleAr: 'خدمة التوصيل وتجربة السجاد الفاخر بالمنزل',
      subtitle: 'WHITE-GLOVE UAE SHOWROOM DIRECT',
      description: 'Request up to 3 hand-knotted carpet pieces delivered directly to your Dubai or Abu Dhabi villa for on-site lighting trial before purchase.',
      badge: 'VIP Home Trial',
      imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      buttonText: 'Book Villa Trial',
      buttonLink: '#custom-quote',
      position: 'bottom-left',
      isActive: true,
      bgColor: '#EFECE6'
    },
    {
      id: 'banner-bottom-2',
      title: '100% Pure Ghazni Wool & Mulberry Silk Guarantee',
      titleAr: 'ضمان الجودة والأصالة للسجاد اليدوي',
      subtitle: 'HERITAGE CERTIFIED CRAFTSMANSHIP',
      description: 'Every carpet comes with a physical Certificate of Authenticity specifying loom region, KPSI knot density, material purity, and weaver master sign-off.',
      badge: 'Certificate Included',
      imageUrl: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1200&q=80',
      buttonText: 'View Heritage Certs',
      buttonLink: '#catalog',
      position: 'bottom-right',
      isActive: true,
      bgColor: '#FFFFFF'
    }
  ],
  rugAreas: [
    { id: 'area-1', title: 'Runner Rugs', sizeFilterValue: 'Runner', svgType: 'runner', isActive: true },
    { id: 'area-2', title: '2×3 Area Rugs', sizeFilterValue: '2x3', svgType: '2x3', isActive: true },
    { id: 'area-3', title: '3×5 Area Rugs', sizeFilterValue: '3x5', svgType: '3x5', isActive: true },
    { id: 'area-4', title: '4×6 Area Rugs', sizeFilterValue: '4x6', svgType: '4x6', isActive: true },
    { id: 'area-5', title: '5×7 Area Rugs', sizeFilterValue: '5x7', svgType: '5x7', isActive: true },
    { id: 'area-6', title: '6×9 Area Rugs', sizeFilterValue: '6x9', svgType: '6x9', isActive: true },
    { id: 'area-7', title: '8×10 Area Rugs', sizeFilterValue: '8x10', svgType: '8x10', isActive: true },
    { id: 'area-8', title: '9×12 Area Rugs', sizeFilterValue: '9x12', svgType: '9x12', isActive: true },
    { id: 'area-9', title: '10×14 Area Rugs', sizeFilterValue: '10x14', svgType: '10x14', isActive: true },
    { id: 'area-10', title: 'Round Rugs', sizeFilterValue: 'Round', svgType: 'round', isActive: true },
    { id: 'area-11', title: 'Bath Mats', sizeFilterValue: 'Bath', svgType: 'bath', isActive: true },
    { id: 'area-12', title: 'Doormats', sizeFilterValue: 'Doormat', svgType: 'doormat', isActive: true }
  ],
  rugColors: [
    { id: 'color-1', title: 'Blue', colorFilterValue: 'Blue', primaryHex: '#4f92d6', isSplit: false, isActive: true },
    { id: 'color-2', title: 'Natural & Neutral', colorFilterValue: 'Neutral', primaryHex: '#f0ede1', isSplit: false, isActive: true },
    { id: 'color-3', title: 'Green', colorFilterValue: 'Green', primaryHex: '#9abb8a', isSplit: false, isActive: true },
    { id: 'color-4', title: 'Brown & Taupe', colorFilterValue: 'Brown', primaryHex: '#82786d', isSplit: false, isActive: true },
    { id: 'color-5', title: 'Black', colorFilterValue: 'Black', primaryHex: '#3c3b3a', isSplit: false, isActive: true },
    { id: 'color-6', title: 'Multicolor', colorFilterValue: 'Multicolor', primaryHex: '#d97706', secondaryHex: '#2563eb', isSplit: true, isActive: true },
    { id: 'color-7', title: 'Grey & Silver', colorFilterValue: 'Grey', primaryHex: '#b0b3b8', secondaryHex: '#71717a', isSplit: true, isActive: true },
    { id: 'color-8', title: 'White & Cream', colorFilterValue: 'White', primaryHex: '#fcfbf7', secondaryHex: '#e5e2d6', isSplit: true, isActive: true },
    { id: 'color-9', title: 'Black & White', colorFilterValue: 'Black & White', primaryHex: '#18181b', secondaryHex: '#ffffff', isSplit: true, isActive: true },
    { id: 'color-10', title: 'Red & Burgundy', colorFilterValue: 'Red', primaryHex: '#be4b49', secondaryHex: '#881337', isSplit: true, isActive: true },
    { id: 'color-11', title: 'Orange & Yellow', colorFilterValue: 'Yellow', primaryHex: '#eab308', secondaryHex: '#d97706', isSplit: true, isActive: true },
    { id: 'color-12', title: 'Pink & Purple', colorFilterValue: 'Pink', primaryHex: '#f472b6', secondaryHex: '#a855f7', isSplit: true, isActive: true }
  ],
  colorGuides: [
    {
      id: 'guide-1',
      title: 'Royal Sapphire & Celestial Blue Palette',
      colorFilterValue: 'Blue',
      primaryHex: '#1e3a8a',
      secondaryHex: '#3b82f6',
      description: 'Hand-dyed indigo & lapis lazuli tones that create serene, timeless luxury in contemporary living spaces.',
      imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80',
      featuredTags: ['IndigoSilk', 'LapisLazuli', 'RoyalBlue'],
      isActive: true
    },
    {
      id: 'guide-2',
      title: 'Ghazni Crimson & Persian Ruby Heritage',
      colorFilterValue: 'Red',
      primaryHex: '#881337',
      secondaryHex: '#dc2626',
      description: 'Traditional pomegranate dye extracted using century-old recipes for rich, opulent dining and salon areas.',
      imageUrl: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1200&q=80',
      featuredTags: ['PersianRuby', 'PomegranateDye', 'ClassicTabriz'],
      isActive: true
    },
    {
      id: 'guide-3',
      title: 'Oatmeal & Ivory Earth Neutrals',
      colorFilterValue: 'Neutral',
      primaryHex: '#f5f5f4',
      secondaryHex: '#d6d3d1',
      description: 'Undyed natural sheep wool and unbleached silk highlights for warm, minimalist villa aesthetics.',
      imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
      featuredTags: ['NaturalWool', 'MinimalistIvory', 'OrganicBeige'],
      isActive: true
    },
    {
      id: 'guide-4',
      title: 'Emerald Oasis & Sage Botanical Weaves',
      colorFilterValue: 'Green',
      primaryHex: '#064e3b',
      secondaryHex: '#10b981',
      description: 'Deep forest and pistachio hues crafted with natural copper & weld botanical dyes.',
      imageUrl: 'https://images.unsplash.com/photo-1545232979-fbf34fc366c4?auto=format&fit=crop&w=1200&q=80',
      featuredTags: ['EmeraldSilk', 'BotanicalDyes', 'ForestSage'],
      isActive: true
    }
  ],
  roomAreaCategories: [
    {
      id: 'room-1',
      areaTitle: 'Grand Living Room Lounge',
      sizeFilterValue: '8x10',
      imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      guideAdvice: 'Place all front sofa legs on the carpet for a connected, conversational seating arrangement. Recommended: 8×10 ft or 9×12 ft.',
      badge: 'Most Popular Living Room Choice',
      isActive: true
    },
    {
      id: 'room-2',
      areaTitle: 'Master Bedroom Sanctuary',
      sizeFilterValue: '6x9',
      imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
      guideAdvice: 'Extend 3 feet of plush hand-knotted pile beyond the foot and sides of King or Queen bed frames for morning warmth.',
      badge: 'Plush Underfoot Comfort',
      isActive: true
    },
    {
      id: 'room-3',
      areaTitle: 'Opulent Dining Room Enclosure',
      sizeFilterValue: '9x12',
      imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
      guideAdvice: 'Ensure the carpet extends at least 24 inches past all table edges so chairs remain safely on the rug when pulled out.',
      badge: 'Stain-Resistant High Density',
      isActive: true
    },
    {
      id: 'room-4',
      areaTitle: 'Grand Foyer & Hallway Runner',
      sizeFilterValue: 'Runner',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
      guideAdvice: 'Elongate corridors with high-KPSI double-knot runners that withstand heavy foot traffic while making a regal first impression.',
      badge: 'Heavy Traffic Durable',
      isActive: true
    }
  ],
  blogPosts: [
    {
      id: 'post-1',
      title: 'How to Choose the Perfect Persian Rug Size for Your Villa',
      slug: 'choose-perfect-persian-rug-size-dubai-villa',
      excerpt: 'A comprehensive guide on measuring seating zones, dining tables, and bedroom proportions in modern UAE architecture.',
      content: 'When selecting a hand-knotted carpet for luxury residences in Dubai or Abu Dhabi, proportions dictate everything. An undersized rug makes a grand salon look fragmented, while a well-proportioned 8x10 or 9x12 ft piece anchors furniture into a cohesive architectural statement...\n\nKey Rule 1: Living Rooms - Ensure the front two legs of sofas and armchairs rest comfortably on the rug border.\nKey Rule 2: Dining Rooms - Allow 60 cm (24 inches) of carpet margin beyond table edges so chairs remain level when guests rise.\nKey Rule 3: High-Ceiling Foyers - Opt for central medallion patterns that echo chandelier symmetry.',
      author: 'Master Weaver Farid Tabrizi',
      date: 'August 5, 2026',
      readTime: '5 min read',
      imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80',
      category: 'Rug Buyer Guide',
      tags: ['InteriorDesign', 'DubaiVillas', 'PersianRugSizing'],
      isPublished: true
    },
    {
      id: 'post-2',
      title: 'Understanding Knot Density (KPSI) in Hand-Knotted Carpets',
      slug: 'understanding-knot-density-kpsi-guide',
      excerpt: 'Learn why KPSI determines detail clarity, structural longevity, and museum-grade collector value in silk and wool carpets.',
      content: 'KPSI (Knots Per Square Inch) is the gold standard metric for assessing hand-knotted carpet craftsmanship. Similar to megapixel resolution in digital photography, higher KPSI allows master weavers to execute intricate floral curves, micro medallion details, and sharp calligraphic borders...\n\n- Standard Grade (120-200 KPSI): Durable daily wear wool rugs.\n- Fine Luxury Grade (250-380 KPSI): High-altitude Ghazni wool with silk highlights.\n- Museum Collection Grade (400+ KPSI): Pure mulberry silk warps and wefts taking 18+ months of artisan hand-knotting per rug.',
      author: 'Dr. Soraya Al-Husseini (Textile Curator)',
      date: 'July 28, 2026',
      readTime: '7 min read',
      imageUrl: 'https://images.unsplash.com/photo-1579656381226-5fc0f0100c3b?auto=format&fit=crop&w=1200&q=80',
      category: 'Craftsmanship',
      tags: ['KPSI', 'SilkCarpet', 'MuseumGrade'],
      isPublished: true
    },
    {
      id: 'post-3',
      title: 'Essential Care & Maintenance Tips for Pure Wool & Silk Rugs',
      slug: 'essential-care-maintenance-wool-silk-carpets',
      excerpt: 'Protect your investment with professional vacuuming guidelines, spill emergency protocols, and seasonal rotation schedules.',
      content: 'Hand-knotted Ghazni wool and mulberry silk carpets are naturally resilient due to lanolin oils in high-altitude fleece. However, proper care ensures they retain vibrant botanical colors across generations...\n\n1. Vacuuming: Use suction-only mode without rotating beater bars to preserve fringe ends.\n2. Spill Management: Blot immediately with clean cotton towels; never rub wool fibers harshly.\n3. Rotation: Rotate carpet 180 degrees every 6 months to ensure uniform exposure to natural UAE sunlight.',
      author: 'Art Wool Heritage Preservation Team',
      date: 'July 14, 2026',
      readTime: '4 min read',
      imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
      category: 'Carpet Care',
      tags: ['Maintenance', 'WoolCare', 'Preservation'],
      isPublished: true
    }
  ],
  googleReviews: [
    {
      id: 'rev-1',
      authorName: 'Sheikh Mansoor Al-Nahyan',
      authorPhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      relativeTime: '2 days ago',
      text: 'Exquisite Tabriz silk carpet! The Art Wool team arranged white-glove villa delivery to Emirates Hills so we could see the rug under our chandelier lighting before finalizing. Outstanding service.',
      verifiedPurchase: true,
      location: 'Dubai, UAE'
    },
    {
      id: 'rev-2',
      authorName: 'Elena Rostova',
      authorPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      relativeTime: '1 week ago',
      text: 'Purchased an 8x10 Ghazni wool rug for our penthouse in Palm Jumeirah. The 420 KPSI knot density is unbelievable — soft underfoot and the color palette is so rich. Certificate of Authenticity included!',
      verifiedPurchase: true,
      location: 'Palm Jumeirah, Dubai'
    },
    {
      id: 'rev-3',
      authorName: 'Tariq Al-Mansoori',
      authorPhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      relativeTime: '2 weeks ago',
      text: 'The SQ FT calculator made custom wall-to-wall ordering for our executive conference room seamless. Delivered in 4 days with professional under-padding installation.',
      verifiedPurchase: true,
      location: 'Abu Dhabi, UAE'
    },
    {
      id: 'rev-4',
      authorName: 'Sarah Jenkins',
      authorPhoto: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      rating: 5,
      relativeTime: '3 weeks ago',
      text: 'Incredible customer support on WhatsApp. They helped us choose between Anatolian vintage blue and Ghazni crimson with video calls from the Al Quoz showroom. 10/10 recommendation!',
      verifiedPurchase: true,
      location: 'Jumeirah Golf Estates'
    }
  ]
};

const INITIAL_PAYMENT_CONFIG: PaymentGatewayConfig = {
  stripe: {
    enabled: true,
    mode: 'test',
    publishableKey: 'pk_test_51PxxxAWC_ArtWoolCarpet_UAE_2026',
    secretKey: 'sk_test_51PxxxAWC_SecretKey_ArtWoolCarpet_UAE',
    webhookSecret: 'whsec_991823719827391827391',
    accountId: 'acct_1AWC_UAE_Merchant',
    merchantName: 'Art Wool Carpet LLC (Dubai)',
    currency: 'AED',
    enableApplePay: true,
    enableGooglePay: true
  },
  telr: {
    enabled: true,
    mode: 'test',
    storeId: '28194',
    authKey: 'telr_auth_key_artwool_uae_2026',
    merchantName: 'Art Wool Carpet Telr Gateway',
    currency: 'AED'
  },
  ziina: {
    enabled: false,
    mode: 'test',
    apiKey: 'ziina_api_key_demo',
    publicToken: 'ziina_pub_token_demo',
    currency: 'AED'
  },
  bankTransfer: {
    enabled: true,
    beneficiaryName: 'Art Wool Carpet LLC',
    bankName: 'Emirates NBD Bank (Dubai)',
    accountNumber: '1014829100021',
    iban: 'AE4503300000001014829100021',
    swiftCode: 'EBILAEADXXX',
    branchName: 'Dubai Silicon Oasis Branch',
    instructionsEn: 'Please transfer total AED amount to our Emirates NBD account. Quote your Order # in the transfer remark.',
    instructionsAr: 'يرجى تحويل المبلغ الإجمالي بالدرهم الإماراتي إلى حسابنا في بنك الإمارات دبي الوطني مع كتابة رقم الطلب في ملاحظة التحويل.'
  },
  cashOnDelivery: {
    enabled: true,
    maxLimitAED: 15000,
    surchargeAED: 0,
    requirePhoneVerification: true,
    allowCardOnDelivery: true
  },
  general: {
    autoTaxReceipt: true,
    vatPercentage: 5,
    payoutSchedule: 'Daily',
    notifyEmailOnPayout: 'accounts@artwoolcarpet.ae',
    mysqlSyncStatus: 'Connected',
    lastSyncTimestamp: new Date().toISOString()
  }
};

const INITIAL_NOTIFICATIONS: AdminNotification[] = [
  {
    id: 'notif-1',
    type: 'order',
    title: 'Order Status Dispatched',
    message: 'Order AWC-2026-8801 for Sheikh Khalid Al-Qasimi updated to "Dispatched". Mock Email & SMS sent.',
    timestamp: '2026-08-09T08:15:00Z',
    read: false,
    orderId: 'ord-8801',
    channelSent: ['Email', 'SMS']
  },
  {
    id: 'notif-2',
    type: 'quotation',
    title: 'New RFQ Received',
    message: 'Burj Al Arab Suite Renovation submitted RFQ #RFQ-2026-0091 for 432 sq ft custom carpet.',
    timestamp: '2026-08-07T11:20:00Z',
    read: false
  },
  {
    id: 'notif-3',
    type: 'inventory',
    title: 'Low Stock Alert',
    message: 'Anatolian Sultan Vintage Turkish Wool Rug (SKU: AWC-TUR-002) is down to 12 units.',
    timestamp: '2026-08-06T14:00:00Z',
    read: true
  }
];

const INITIAL_SENT_LOGS: SentMessageLog[] = [
  {
    id: 'msg-1',
    type: 'Email',
    recipientName: 'Sheikh Khalid Al-Qasimi',
    recipientContact: 'khalid.qasimi@royalpalace.ae',
    subject: 'Art Wool Carpet: Order #AWC-2026-8801 Dispatched',
    body: 'Dear Sheikh Khalid Al-Qasimi,\n\nYour order #AWC-2026-8801 containing 2x Royal Tabriz Silk & Wool Persian Carpets has been Dispatched via Express Logistics.\nTracking ID: TRK-DXB-99881.\nDelivery Note: Our white-glove driver will contact you 1 hour prior to arrival.\n\nThank you for choosing Art Wool Carpet.',
    timestamp: '2026-08-09T08:15:00Z',
    orderNumber: 'AWC-2026-8801',
    status: 'Delivered'
  },
  {
    id: 'msg-2',
    type: 'SMS',
    recipientName: 'Sheikh Khalid Al-Qasimi',
    recipientContact: '+971 50 112 3456',
    body: 'Art Wool Carpet: Order AWC-2026-8801 is now Dispatched. Driver will call before arrival. Track: TRK-DXB-99881',
    timestamp: '2026-08-09T08:15:00Z',
    orderNumber: 'AWC-2026-8801',
    status: 'Delivered'
  }
];

interface AdminContextType {
  products: Product[];
  addProduct: (productData: Partial<Product>) => void;
  updateProduct: (id: string, productData: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // TAXONOMIES (Category, Brand, Weaving Type, Color Palette)
  categories: CategoryEntity[];
  addCategory: (cat: Partial<CategoryEntity>) => void;
  updateCategory: (id: string, catData: Partial<CategoryEntity>) => void;
  deleteCategory: (id: string) => void;

  brands: BrandEntity[];
  addBrand: (br: Partial<BrandEntity>) => void;
  updateBrand: (id: string, brData: Partial<BrandEntity>) => void;
  deleteBrand: (id: string) => void;

  weavingTypes: WeavingTypeEntity[];
  addWeavingType: (wt: Partial<WeavingTypeEntity>) => void;
  updateWeavingType: (id: string, wtData: Partial<WeavingTypeEntity>) => void;
  deleteWeavingType: (id: string) => void;

  colorPalettes: ColorPaletteEntity[];
  addColorPalette: (cp: Partial<ColorPaletteEntity>) => void;
  updateColorPalette: (id: string, cpData: Partial<ColorPaletteEntity>) => void;
  deleteColorPalette: (id: string) => void;

  warehouses: Warehouse[];
  addWarehouse: (wh: Warehouse) => void;
  customers: Customer[];
  addCustomer: (cust: Partial<Customer>) => void;
  updateCustomer: (id: string, custData: Partial<Customer>) => void;
  deleteCustomer: (id: string) => void;
  orders: Order[];
  addOrder: (orderData: Partial<Order>) => Order;
  updateOrderStatus: (orderId: string, status: Order['orderStatus']) => void;
  updateOrderDetails: (orderId: string, details: Partial<Order>) => void;
  deleteOrder: (orderId: string) => void;
  quotations: CustomCarpetRequest[];
  addQuotation: (q: Partial<CustomCarpetRequest>) => void;
  updateQuotationStatus: (id: string, status: CustomCarpetRequest['status'], quotedPrice?: number) => void;
  deleteQuotation: (id: string) => void;
  receipts: PaymentReceipt[];
  addReceipt: (recData: Partial<PaymentReceipt>) => void;
  updateReceipt: (id: string, recData: Partial<PaymentReceipt>) => void;
  deleteReceipt: (id: string) => void;
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: Partial<SiteSettings>) => void;
  paymentConfig: PaymentGatewayConfig;
  updatePaymentConfig: (config: Partial<PaymentGatewayConfig>) => Promise<void>;
  addAuditLog: (action: string, details: string) => void;
  addHeroSlide: (slide: HeroSlide) => void;
  updateHeroSlide: (id: string, slideData: Partial<HeroSlide>) => void;
  deleteHeroSlide: (id: string) => void;
  reorderHeroSlides: (newSlides: HeroSlide[]) => void;
  toggleHeroSlideActive: (id: string) => void;
  suppliers: Supplier[];
  addSupplier: (sup: Partial<Supplier>) => void;
  updateSupplier: (id: string, supData: Partial<Supplier>) => void;
  deleteSupplier: (id: string) => void;
  auditLogs: AuditLog[];
  logActivity: (action: string, details: string) => void;
  activeAdminTab: string;
  setActiveAdminTab: (tab: string) => void;
  adminRole: 'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant';
  setAdminRole: (role: 'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant') => void;
  isAdminAuthenticated: boolean;
  isAdminLoginModalOpen: boolean;
  setIsAdminLoginModalOpen: (open: boolean) => void;
  loginAdmin: (email?: string, password?: string, role?: 'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant') => boolean;
  logoutAdmin: () => void;
  notifications: AdminNotification[];
  markNotificationAsRead: (id: string) => void;
  clearAllNotifications: () => void;
  sentMessagesLog: SentMessageLog[];
  sendMockNotification: (order: Order, newStatus: string, channels?: ('Email' | 'SMS')[]) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<CategoryEntity[]>(INITIAL_CATEGORIES);
  const [brands, setBrands] = useState<BrandEntity[]>(INITIAL_BRANDS);
  const [weavingTypes, setWeavingTypes] = useState<WeavingTypeEntity[]>(INITIAL_WEAVING_TYPES);
  const [colorPalettes, setColorPalettes] = useState<ColorPaletteEntity[]>(INITIAL_COLOR_PALETTES);

  const [warehouses, setWarehouses] = useState<Warehouse[]>(INITIAL_WAREHOUSES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [quotations, setQuotations] = useState<CustomCarpetRequest[]>(INITIAL_QUOTATIONS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [receipts, setReceipts] = useState<PaymentReceipt[]>(INITIAL_RECEIPTS);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [paymentConfig, setPaymentConfig] = useState<PaymentGatewayConfig>(INITIAL_PAYMENT_CONFIG);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(INITIAL_AUDIT_LOGS);

  useEffect(() => {
    fetch('/api/settings/payment')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.config) {
          setPaymentConfig(data.config);
        }
      })
      .catch(() => {});

    fetch('/api/settings/site')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSiteSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .catch(() => {});

    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.orders) && data.orders.length > 0) {
          setOrders(data.orders);
        }
      })
      .catch(() => {});
  }, []);

  const addOrder = (orderData: Partial<Order>): Order => {
    const newOrd: Order = {
      id: orderData.id || `ord-${Date.now()}`,
      orderNumber: orderData.orderNumber || `AWC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderData.customerName || 'Admin Gateway Tester',
      customerEmail: orderData.customerEmail || 'accounts@artwoolcarpet.ae',
      customerPhone: orderData.customerPhone || '+971 50 123 4567',
      shippingAddress: orderData.shippingAddress || {
        id: 'addr-1',
        title: 'Dubai Showroom Test',
        fullName: 'Art Wool Carpet Tester',
        mobile: '+971 50 123 4567',
        addressLine: 'IT Plaza Shop F31, Silicon Oasis',
        city: 'Dubai',
        area: 'Silicon Oasis',
        country: 'United Arab Emirates'
      },
      deliveryMethod: (orderData.deliveryMethod as any) || 'Express',
      paymentMethod: (orderData.paymentMethod as any) || 'Credit Card',
      paymentStatus: orderData.paymentStatus || 'Paid',
      orderStatus: orderData.orderStatus || 'Confirmed',
      trackingNumber: orderData.trackingNumber || `TRK-AWC-${Math.floor(100000 + Math.random() * 900000)}`,
      items: orderData.items || [
        {
          id: 'item-test-1',
          productId: 'prod-001',
          product: INITIAL_PRODUCTS[0],
          selectedSize: INITIAL_PRODUCTS[0].sizes[0],
          quantity: 1,
          unitPrice: orderData.totalAED || 250
        }
      ],
      subtotalAED: orderData.subtotalAED || orderData.totalAED || 250,
      discountAED: 0,
      shippingFeeAED: 0,
      taxAED: Math.round((orderData.totalAED || 250) * 0.05),
      totalAED: orderData.totalAED || 250,
      createdAt: orderData.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setOrders((prev) => [newOrd, ...prev]);
    logActivity('ADD_ORDER', `Created order #${newOrd.orderNumber} for ${newOrd.customerName}`);

    fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newOrd)
    }).catch(() => {});

    return newOrd;
  };

  const updatePaymentConfig = async (configData: Partial<PaymentGatewayConfig>) => {
    const updated = { ...paymentConfig, ...configData };
    setPaymentConfig(updated);

    try {
      await fetch('/api/settings/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch (e) {
      console.warn('Backend payment config sync notice:', e);
    }
  };
  const [notifications, setNotifications] = useState<AdminNotification[]>(INITIAL_NOTIFICATIONS);
  const [sentMessagesLog, setSentMessagesLog] = useState<SentMessageLog[]>(INITIAL_SENT_LOGS);
  
  const [activeAdminTab, setActiveAdminTab] = useState<string>('dashboard');
  const [adminRole, setAdminRole] = useState<'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant'>('Super Admin');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isAdminLoginModalOpen, setIsAdminLoginModalOpen] = useState<boolean>(false);

  const loginAdmin = (
    email?: string,
    password?: string,
    role: 'Super Admin' | 'Manager' | 'Warehouse Staff' | 'Sales Staff' | 'Accountant' = 'Super Admin'
  ) => {
    setIsAdminAuthenticated(true);
    setAdminRole(role);
    setIsAdminLoginModalOpen(false);
    logActivity('ADMIN_LOGIN', `Admin logged in successfully as ${role} (${email || 'admin@artwoolcarpet.ae'})`);
    return true;
  };

  const logoutAdmin = () => {
    setIsAdminAuthenticated(false);
    logActivity('ADMIN_LOGOUT', `Admin session terminated for ${adminRole}`);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const sendMockNotification = (order: Order, newStatus: string, channels: ('Email' | 'SMS')[] = ['Email', 'SMS']) => {
    const timestamp = new Date().toISOString();
    const newLogs: SentMessageLog[] = [];

    if (channels.includes('Email')) {
      newLogs.push({
        id: `email-${Date.now()}`,
        type: 'Email',
        recipientName: order.customerName,
        recipientContact: order.customerEmail,
        subject: `Art Wool Carpet: Order #${order.orderNumber} ${newStatus}`,
        body: `Dear ${order.customerName},\n\nYour order #${order.orderNumber} status has been updated to "${newStatus}".\nTracking Code: ${order.trackingNumber}.\nDelivery Address: ${order.shippingAddress.addressLine}, ${order.shippingAddress.city}.\n\nThank you for choosing Art Wool Carpet LLC.`,
        timestamp,
        orderNumber: order.orderNumber,
        status: 'Delivered'
      });
    }

    if (channels.includes('SMS')) {
      newLogs.push({
        id: `sms-${Date.now()}`,
        type: 'SMS',
        recipientName: order.customerName,
        recipientContact: order.customerPhone,
        body: `Art Wool Carpet: Order ${order.orderNumber} status is now ${newStatus}. Tracking: ${order.trackingNumber}`,
        timestamp,
        orderNumber: order.orderNumber,
        status: 'Delivered'
      });
    }

    setSentMessagesLog((prev) => [...newLogs, ...prev]);

    // Create Notification
    const newNotif: AdminNotification = {
      id: `notif-${Date.now()}`,
      type: 'order',
      title: `Order Status: ${newStatus}`,
      message: `Order ${order.orderNumber} for ${order.customerName} updated to "${newStatus}". Mock ${channels.join(' & ')} dispatched.`,
      timestamp,
      read: false,
      orderId: order.id,
      channelSent: channels
    };

    setNotifications((prev) => [newNotif, ...prev]);
  };

  const logActivity = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userRole: adminRole,
      userName: 'Administrator (Migdigit IT)',
      action,
      details,
      ipAddress: '194.170.21.14'
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const addProduct = (p: Partial<Product>) => {
    const newProd: Product = {
      id: `prod-${Date.now()}`,
      sku: p.sku || `AWC-NEW-${Math.floor(100 + Math.random() * 900)}`,
      barcode: p.barcode || `8901234${Math.floor(100000 + Math.random() * 900000)}`,
      name: p.name || 'Untitled Carpet',
      nameAr: p.nameAr,
      brand: p.brand || 'Art Wool Heritage',
      collection: p.collection || 'Standard Collection',
      category: p.category || 'Wool Carpets',
      subcategory: p.subcategory || 'Handmade Wool',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      status: 'In Stock',
      basePrice: p.basePrice || 1200,
      pricePerSqFt: p.pricePerSqFt || 50,
      rating: 5.0,
      reviewCount: 0,
      images: p.images && p.images.length > 0 ? p.images : ['https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80'],
      sizes: p.sizes || [
        { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
        { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 2.8 }
      ],
      specifications: p.specifications || {
        material: '100% Wool',
        weavingMethod: 'Handmade',
        origin: 'Turkey',
        pattern: 'Geometric',
        primaryColor: 'Cream',
        secondaryColors: ['Gold'],
        shape: 'Rectangular',
        pileHeightMm: 10,
        thicknessMm: 12,
        weightKg: 12,
        careInstructions: 'Dry clean only'
      },
      totalStock: p.totalStock || 20,
      tags: p.tags || ['New']
    };

    setProducts((prev) => [newProd, ...prev]);
    logActivity('ADD_PRODUCT', `Added new product "${newProd.name}" (SKU: ${newProd.sku})`);
  };

  const updateProduct = (id: string, productData: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...productData } : p))
    );
    logActivity('UPDATE_PRODUCT', `Updated product ID ${id}`);
  };

  const deleteProduct = (id: string) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    logActivity('DELETE_PRODUCT', `Deleted product "${target?.name || id}"`);
  };

  // CATEGORY TAXONOMY CRUD
  const addCategory = (cat: Partial<CategoryEntity>) => {
    const newCat: CategoryEntity = {
      id: `cat-${Date.now()}`,
      name: cat.name || 'New Category',
      nameAr: cat.nameAr,
      code: cat.code || `CAT-${Math.floor(100 + Math.random() * 900)}`,
      description: cat.description || '',
      iconName: cat.iconName || 'Package',
      imageUrl: cat.imageUrl || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80',
      isActive: true
    };
    setCategories((prev) => [...prev, newCat]);
    logActivity('ADD_CATEGORY', `Created category "${newCat.name}" (${newCat.code})`);
  };

  const updateCategory = (id: string, catData: Partial<CategoryEntity>) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, ...catData } : c)));
    logActivity('UPDATE_CATEGORY', `Updated category ID ${id}`);
  };

  const deleteCategory = (id: string) => {
    const target = categories.find((c) => c.id === id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
    logActivity('DELETE_CATEGORY', `Deleted category "${target?.name || id}"`);
  };

  // BRAND TAXONOMY CRUD
  const addBrand = (br: Partial<BrandEntity>) => {
    const newBr: BrandEntity = {
      id: `br-${Date.now()}`,
      name: br.name || 'New Brand',
      originCountry: br.originCountry || 'United Arab Emirates',
      website: br.website,
      logoUrl: br.logoUrl,
      description: br.description || '',
      isActive: true
    };
    setBrands((prev) => [...prev, newBr]);
    logActivity('ADD_BRAND', `Created brand "${newBr.name}" (${newBr.originCountry})`);
  };

  const updateBrand = (id: string, brData: Partial<BrandEntity>) => {
    setBrands((prev) => prev.map((b) => (b.id === id ? { ...b, ...brData } : b)));
    logActivity('UPDATE_BRAND', `Updated brand ID ${id}`);
  };

  const deleteBrand = (id: string) => {
    const target = brands.find((b) => b.id === id);
    setBrands((prev) => prev.filter((b) => b.id !== id));
    logActivity('DELETE_BRAND', `Deleted brand "${target?.name || id}"`);
  };

  // WEAVING TYPE TAXONOMY CRUD
  const addWeavingType = (wt: Partial<WeavingTypeEntity>) => {
    const newWt: WeavingTypeEntity = {
      id: `wt-${Date.now()}`,
      name: wt.name || 'New Weaving Method',
      knotDensityRange: wt.knotDensityRange || '200 - 400 KPSI',
      careLevel: wt.careLevel || 'Moderate',
      description: wt.description || '',
      isActive: true
    };
    setWeavingTypes((prev) => [...prev, newWt]);
    logActivity('ADD_WEAVING_TYPE', `Created weaving method "${newWt.name}"`);
  };

  const updateWeavingType = (id: string, wtData: Partial<WeavingTypeEntity>) => {
    setWeavingTypes((prev) => prev.map((w) => (w.id === id ? { ...w, ...wtData } : w)));
    logActivity('UPDATE_WEAVING_TYPE', `Updated weaving method ID ${id}`);
  };

  const deleteWeavingType = (id: string) => {
    const target = weavingTypes.find((w) => w.id === id);
    setWeavingTypes((prev) => prev.filter((w) => w.id !== id));
    logActivity('DELETE_WEAVING_TYPE', `Deleted weaving method "${target?.name || id}"`);
  };

  // COLOR PALETTE TAXONOMY CRUD
  const addColorPalette = (cp: Partial<ColorPaletteEntity>) => {
    const newCp: ColorPaletteEntity = {
      id: `col-${Date.now()}`,
      name: cp.name || 'New Color Palette',
      hexCode: cp.hexCode || '#1e3a8a',
      secondaryHex: cp.secondaryHex || '#d97706',
      family: cp.family || 'Warm',
      description: cp.description || '',
      isActive: true
    };
    setColorPalettes((prev) => [...prev, newCp]);
    logActivity('ADD_COLOR_PALETTE', `Created color palette "${newCp.name}" (${newCp.hexCode})`);
  };

  const updateColorPalette = (id: string, cpData: Partial<ColorPaletteEntity>) => {
    setColorPalettes((prev) => prev.map((c) => (c.id === id ? { ...c, ...cpData } : c)));
    logActivity('UPDATE_COLOR_PALETTE', `Updated color palette ID ${id}`);
  };

  const deleteColorPalette = (id: string) => {
    const target = colorPalettes.find((c) => c.id === id);
    setColorPalettes((prev) => prev.filter((c) => c.id !== id));
    logActivity('DELETE_COLOR_PALETTE', `Deleted color palette "${target?.name || id}"`);
  };

  const addWarehouse = (wh: Warehouse) => {
    setWarehouses((prev) => [...prev, wh]);
    logActivity('ADD_WAREHOUSE', `Added new warehouse "${wh.name}" (${wh.code})`);
  };

  const updateOrderStatus = (orderId: string, status: Order['orderStatus']) => {
    let targetOrder: Order | undefined;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id === orderId) {
          targetOrder = { ...o, orderStatus: status, updatedAt: new Date().toISOString() };
          return targetOrder;
        }
        return o;
      })
    );
    logActivity('ORDER_STATUS_CHANGE', `Changed order ${orderId} status to "${status}"`);
    
    if (targetOrder) {
      sendMockNotification(targetOrder, status, ['Email', 'SMS']);
    }
  };

  const updateQuotationStatus = (id: string, status: CustomCarpetRequest['status'], quotedPrice?: number) => {
    setQuotations((prev) =>
      prev.map((q) =>
        q.id === id
          ? {
              ...q,
              status,
              quotedPriceAED: quotedPrice !== undefined ? quotedPrice : q.quotedPriceAED
            }
          : q
      )
    );
    logActivity('QUOTATION_UPDATE', `Updated RFQ ID ${id} to status "${status}"`);
  };

  const updateOrderDetails = (orderId: string, details: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...details, updatedAt: new Date().toISOString() } : o))
    );
    logActivity('UPDATE_ORDER_DETAILS', `Updated order details for ${orderId}`);
  };

  const deleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    logActivity('DELETE_ORDER', `Deleted order ${orderId}`);
  };

  const addReceipt = (recData: Partial<PaymentReceipt>) => {
    const newRec: PaymentReceipt = {
      id: `rec-${Date.now()}`,
      receiptNumber: recData.receiptNumber || `REC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      orderId: recData.orderId,
      orderNumber: recData.orderNumber || 'AWC-2026-MANUAL',
      customerName: recData.customerName || 'Walk-in Client',
      customerEmail: recData.customerEmail || 'client@domain.ae',
      customerPhone: recData.customerPhone || '+971 50 000 0000',
      subtotalAED: recData.subtotalAED || 1000,
      vatAED: recData.vatAED || 50,
      amountAED: recData.amountAED || 1050,
      paymentMethod: recData.paymentMethod || 'Credit Card',
      paymentStatus: recData.paymentStatus || 'Paid',
      issuedDate: new Date().toISOString(),
      trnNumber: '1004829100003',
      receivedBy: adminRole,
      notes: recData.notes || 'Official Tax Receipt Issued by ERP',
      itemsSummary: recData.itemsSummary || [{ name: 'Custom Carpet Order', qty: 1, totalAED: recData.subtotalAED || 1000 }]
    };

    setReceipts((prev) => [newRec, ...prev]);
    logActivity('ISSUE_RECEIPT', `Issued receipt ${newRec.receiptNumber} for ${newRec.customerName}`);
  };

  const updateReceipt = (id: string, recData: Partial<PaymentReceipt>) => {
    setReceipts((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...recData } : r))
    );
    logActivity('UPDATE_RECEIPT', `Updated receipt ID ${id}`);
  };

  const deleteReceipt = (id: string) => {
    setReceipts((prev) => prev.filter((r) => r.id !== id));
    logActivity('DELETE_RECEIPT', `Deleted receipt ID ${id}`);
  };

  const updateSiteSettings = (settings: Partial<SiteSettings>) => {
    setSiteSettings((prev) => ({ ...prev, ...settings }));
    logActivity('UPDATE_SITE_SETTINGS', 'Updated storefront settings & announcement header');
  };

  const addHeroSlide = (slide: HeroSlide) => {
    const newSlide: HeroSlide = {
      ...slide,
      id: `slide-${Date.now()}`
    };
    setSiteSettings((prev) => ({
      ...prev,
      heroSlides: [...prev.heroSlides, newSlide]
    }));
    logActivity('ADD_HERO_SLIDE', `Added new hero slide "${slide.title}"`);
  };

  const updateHeroSlide = (id: string, slideData: Partial<HeroSlide>) => {
    setSiteSettings((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s) => (s.id === id ? { ...s, ...slideData } : s))
    }));
    logActivity('UPDATE_HERO_SLIDE', `Updated hero slide ${id}`);
  };

  const addCustomer = (cust: Partial<Customer>) => {
    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name: cust.name || 'New Customer',
      email: cust.email || 'customer@domain.ae',
      phone: cust.phone || '+971 50 123 4567',
      group: cust.group || 'Retail',
      discountPercentage: cust.discountPercentage || 0,
      creditLimitAED: cust.creditLimitAED || 10000,
      outstandingBalanceAED: cust.outstandingBalanceAED || 0,
      totalOrders: 0,
      totalSpentAED: 0,
      addresses: cust.addresses || [
        {
          id: `addr-${Date.now()}`,
          title: 'Primary Office',
          fullName: cust.name || 'New Customer',
          mobile: cust.phone || '+971 50 123 4567',
          addressLine: 'Business Bay, Tower A',
          city: 'Dubai',
          area: 'Business Bay',
          country: 'United Arab Emirates',
          isDefault: true
        }
      ]
    };
    setCustomers((prev) => [newCust, ...prev]);
    logActivity('ADD_CUSTOMER', `Added customer "${newCust.name}" (${newCust.group})`);
  };

  const updateCustomer = (id: string, custData: Partial<Customer>) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...custData } : c)));
    logActivity('UPDATE_CUSTOMER', `Updated customer ID ${id}`);
  };

  const deleteCustomer = (id: string) => {
    const target = customers.find((c) => c.id === id);
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    logActivity('DELETE_CUSTOMER', `Deleted customer "${target?.name || id}"`);
  };

  const addSupplier = (sup: Partial<Supplier>) => {
    const newSup: Supplier = {
      id: `sup-${Date.now()}`,
      name: sup.name || 'New Loom Mill',
      code: sup.code || `SUP-${Math.floor(100 + Math.random() * 900)}`,
      contactPerson: sup.contactPerson || 'Sales Director',
      email: sup.email || 'supplier@domain.com',
      phone: sup.phone || '+971 4 000 0000',
      country: sup.country || 'Turkey',
      productsSupplied: sup.productsSupplied || ['Wool Carpets'],
      outstandingBalanceAED: sup.outstandingBalanceAED || 0
    };
    setSuppliers((prev) => [newSup, ...prev]);
    logActivity('ADD_SUPPLIER', `Added supplier "${newSup.name}" (${newSup.code})`);
  };

  const updateSupplier = (id: string, supData: Partial<Supplier>) => {
    setSuppliers((prev) => prev.map((s) => (s.id === id ? { ...s, ...supData } : s)));
    logActivity('UPDATE_SUPPLIER', `Updated supplier ID ${id}`);
  };

  const deleteSupplier = (id: string) => {
    const target = suppliers.find((s) => s.id === id);
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
    logActivity('DELETE_SUPPLIER', `Deleted supplier "${target?.name || id}"`);
  };

  const addQuotation = (q: Partial<CustomCarpetRequest>) => {
    const newQ: CustomCarpetRequest = {
      id: `rfq-${Date.now()}`,
      requestNumber: `RFQ-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: q.customerName || 'Client',
      email: q.email || 'client@domain.ae',
      phone: q.phone || '+971 50 000 0000',
      projectType: q.projectType || 'Villa',
      lengthFt: q.lengthFt || 10,
      widthFt: q.widthFt || 8,
      totalSqFt: (q.lengthFt || 10) * (q.widthFt || 8),
      shape: q.shape || 'Rectangular',
      materialPreference: q.materialPreference || '100% Ghazni Wool',
      colorPalette: q.colorPalette || 'Beige / Gold',
      designStyle: q.designStyle || 'Traditional Medallion',
      estimatedBudgetAED: q.estimatedBudgetAED || 15000,
      status: 'Pending Review',
      quotedPriceAED: q.quotedPriceAED || 14000,
      notes: q.notes || 'RFQ logged manually by ERP admin.',
      createdAt: new Date().toISOString()
    };
    setQuotations((prev) => [newQ, ...prev]);
    logActivity('ADD_QUOTATION', `Added B2B RFQ ${newQ.requestNumber} for ${newQ.customerName}`);
  };

  const deleteQuotation = (id: string) => {
    setQuotations((prev) => prev.filter((q) => q.id !== id));
    logActivity('DELETE_QUOTATION', `Deleted RFQ ID ${id}`);
  };

  const deleteHeroSlide = (id: string) => {
    setSiteSettings((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.filter((s) => s.id !== id)
    }));
    logActivity('DELETE_HERO_SLIDE', `Deleted hero slide ${id}`);
  };

  const reorderHeroSlides = (newSlides: HeroSlide[]) => {
    setSiteSettings((prev) => ({
      ...prev,
      heroSlides: newSlides
    }));
    logActivity('REORDER_HERO_SLIDES', 'Reordered homepage hero banners sequence');
  };

  const toggleHeroSlideActive = (id: string) => {
    setSiteSettings((prev) => ({
      ...prev,
      heroSlides: prev.heroSlides.map((s) => (s.id === id ? { ...s, isActive: s.isActive === false ? true : false } : s))
    }));
    logActivity('TOGGLE_HERO_SLIDE', `Toggled visibility of hero banner ID ${id}`);
  };

  return (
    <AdminContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        brands,
        addBrand,
        updateBrand,
        deleteBrand,
        weavingTypes,
        addWeavingType,
        updateWeavingType,
        deleteWeavingType,
        colorPalettes,
        addColorPalette,
        updateColorPalette,
        deleteColorPalette,
        warehouses,
        addWarehouse,
        customers,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        orders,
        addOrder,
        updateOrderStatus,
        updateOrderDetails,
        deleteOrder,
        quotations,
        addQuotation,
        updateQuotationStatus,
        deleteQuotation,
        receipts,
        addReceipt,
        updateReceipt,
        deleteReceipt,
        siteSettings,
        updateSiteSettings,
        paymentConfig,
        updatePaymentConfig,
        addAuditLog: logActivity,
        addHeroSlide,
        updateHeroSlide,
        deleteHeroSlide,
        reorderHeroSlides,
        toggleHeroSlideActive,
        suppliers,
        addSupplier,
        updateSupplier,
        deleteSupplier,
        auditLogs,
        logActivity,
        activeAdminTab,
        setActiveAdminTab,
        adminRole,
        setAdminRole,
        isAdminAuthenticated,
        isAdminLoginModalOpen,
        setIsAdminLoginModalOpen,
        loginAdmin,
        logoutAdmin,
        notifications,
        markNotificationAsRead,
        clearAllNotifications,
        sentMessagesLog,
        sendMockNotification
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};
