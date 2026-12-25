import { Product, Warehouse, Customer, Order, CustomCarpetRequest, Supplier, AuditLog, CategoryEntity, BrandEntity, WeavingTypeEntity, ColorPaletteEntity } from '../types';

export const INITIAL_CATEGORIES: CategoryEntity[] = [
  {
    id: 'cat-1',
    name: 'Persian Carpets',
    nameAr: 'السجاد الفارسي الملكي',
    code: 'PERSIAN',
    description: 'Heritage hand-knotted Persian masterpieces with intricate floral medallions and silk highlights.',
    iconName: 'Crown',
    imageUrl: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-2',
    name: 'Turkish Carpets',
    nameAr: 'السجاد التركي الأناضولي',
    code: 'TURKISH',
    description: 'Vintage Anatolian double-knot weaves washed with natural mineral spring waters.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-3',
    name: 'Wool Carpets',
    nameAr: 'السجاد الصوفي الصافي',
    code: 'WOOL',
    description: '100% pure high-altitude Ghazni and New Zealand wool carpets with luxurious underfoot pile.',
    iconName: 'Layers',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-4',
    name: 'Modern Carpets',
    nameAr: 'السجاد العصري الحديث',
    code: 'MODERN',
    description: 'Contemporary abstract and geometric designs for luxury villas and penthouses.',
    iconName: 'LayoutGrid',
    imageUrl: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-5',
    name: 'Prayer Carpets',
    nameAr: 'سجاد الصلاة الفاخر',
    code: 'PRAYER',
    description: 'Orthopedic foam-padded and high-density woven prayer rugs for mosques and homes.',
    iconName: 'Heart',
    imageUrl: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-6',
    name: 'Office Carpets',
    nameAr: 'سجاد المكاتب والشركات',
    code: 'OFFICE',
    description: 'Heavy commercial-duty wall-to-wall carpet tiles and executive conference rugs.',
    iconName: 'Briefcase',
    imageUrl: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-7',
    name: 'Kids Carpets',
    nameAr: 'سجاد غرف الأطفال',
    code: 'KIDS',
    description: 'Hypoallergenic, ultra-soft plush play mats and kids educational rugs.',
    iconName: 'Smile',
    imageUrl: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80',
    isActive: true
  },
  {
    id: 'cat-8',
    name: 'Outdoor Carpets',
    nameAr: 'السجاد الخارجي والحدائق',
    code: 'OUTDOOR',
    description: 'Weatherproof UV-stabilized patio, terrace, and pool deck woven floorings.',
    iconName: 'Sun',
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80',
    isActive: true
  }
];

export const INITIAL_BRANDS: BrandEntity[] = [
  {
    id: 'br-1',
    name: 'Art Wool Heritage',
    originCountry: 'United Arab Emirates & Iran',
    website: 'https://artwoolcarpet.ae',
    description: 'Royal court weaving mill specialized in high-KPSI silk and Ghazni wool carpets.',
    isActive: true
  },
  {
    id: 'br-2',
    name: 'Anatolian Sultan Looms',
    originCountry: 'Turkey',
    website: 'https://anatoliansultan.com',
    description: 'Historic Turkish double-knot carpet weavers operating since 1888.',
    isActive: true
  },
  {
    id: 'br-3',
    name: 'Nordic Weave Studio',
    originCountry: 'Sweden & UAE',
    website: 'https://nordicweave.ae',
    description: 'Minimalist Scandinavian abstract wool carpets crafted for minimalist interiors.',
    isActive: true
  },
  {
    id: 'br-4',
    name: 'Isfahan Silk Guild',
    originCountry: 'Iran',
    description: 'Master weavers guild producing pure silk carpets with museum-grade knot density.',
    isActive: true
  }
];

export const INITIAL_WEAVING_TYPES: WeavingTypeEntity[] = [
  {
    id: 'wt-1',
    name: 'Hand-Knotted',
    knotDensityRange: '300 – 600 KPSI',
    careLevel: 'Specialist Museum Care',
    description: 'Individual warp and weft hand knots created by master weavers over 8-18 months.',
    isActive: true
  },
  {
    id: 'wt-2',
    name: 'Hand-Tufted',
    knotDensityRange: '150 – 250 KPSI',
    careLevel: 'Moderate',
    description: 'Yarn inserted into canvas backing using hand guns, backed with protective latex.',
    isActive: true
  },
  {
    id: 'wt-3',
    name: 'Machine-Made',
    knotDensityRange: 'High-Density Electronic Jacquard',
    careLevel: 'Easy',
    description: 'Precision power-loomed with Belgian stain-resistant fibers.',
    isActive: true
  },
  {
    id: 'wt-4',
    name: 'Flat-Weave',
    knotDensityRange: 'Reversible Flat Loop',
    careLevel: 'Easy',
    description: 'Traditional Kilim flat woven without pile for low-profile versatility.',
    isActive: true
  }
];

export const INITIAL_COLOR_PALETTES: ColorPaletteEntity[] = [
  {
    id: 'col-1',
    name: 'Imperial Ruby & Ivory',
    hexCode: '#991b1b',
    secondaryHex: '#fef3c7',
    family: 'Warm',
    description: 'Deep ruby red center with warm cream and antique gold accent borders.',
    isActive: true
  },
  {
    id: 'col-2',
    name: 'Anatolian Sapphire & Rust',
    hexCode: '#1e3a8a',
    secondaryHex: '#b45309',
    family: 'Jewel',
    description: 'Deep cobalt navy blue paired with rustic terracotta copper.',
    isActive: true
  },
  {
    id: 'col-3',
    name: 'Desert Dune & Natural Cream',
    hexCode: '#d97706',
    secondaryHex: '#f5f5f4',
    family: 'Neutral',
    description: 'Earthy beige, warm sand, and unbleached organic virgin wool.',
    isActive: true
  },
  {
    id: 'col-4',
    name: 'Charcoal & Silver Viscose',
    hexCode: '#1f2937',
    secondaryHex: '#e5e7eb',
    family: 'Cool',
    description: 'Modern slate gray with shimmering metallic silver silk highlights.',
    isActive: true
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    sku: 'AWC-PER-001',
    barcode: '890123456701',
    name: 'Royal Tabriz Silk & Wool Persian Carpet',
    nameAr: 'سجادة تبریز الملكية الحريرية والصوفية',
    brand: 'Art Wool Heritage',
    collection: 'Persian Imperial Masterpiece',
    category: 'Persian Carpets',
    subcategory: 'Hand-Knotted Silk & Wool',
    shortDescription: 'Exquisite hand-knotted Tabriz carpet crafted with pure Ghazni wool and natural silk highlights.',
    description: 'The Royal Tabriz Masterpiece represents the pinnacle of Persian carpet craftsmanship. Woven by master artisans in Tabriz over 14 months, this rug features a floral medallion centerpiece embedded in deep ruby red and soft gold silk accents. Ideal for majestic grand living rooms and executive reception halls.',
    status: 'In Stock',
    basePrice: 2800, // base 4x6
    pricePerSqFt: 116.6,
    discountPercentage: 15,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    isFlashSale: false,
    rating: 4.9,
    reviewCount: 38,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
      { id: 'sz-5x7', label: '5 × 7 ft', widthFeet: 5, lengthFeet: 7, areaSqFt: 35, priceMultiplier: 1.45 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 2.15 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 3.1 },
      { id: 'sz-9x12', label: '9 × 12 ft', widthFeet: 9, lengthFeet: 12, areaSqFt: 108, priceMultiplier: 4.1 },
      { id: 'sz-10x14', label: '10 × 14 ft', widthFeet: 10, lengthFeet: 14, areaSqFt: 140, priceMultiplier: 5.2 }
    ],
    specifications: {
      material: '70% Ghazni Wool, 30% Natural Mulberry Silk',
      woolType: 'Hand-Spun High-Altitude Ghazni Wool',
      weavingMethod: 'Hand-Knotted',
      origin: 'Tabriz, Iran',
      pattern: 'Central Floral Medallion & Royal Borders',
      primaryColor: 'Imperial Ruby Red',
      secondaryColors: ['Ivory Gold', 'Navy Sapphire', 'Emerald Accents'],
      shape: 'Rectangular',
      pileHeightMm: 9.5,
      thicknessMm: 12,
      weightKg: 18.5,
      knotDensityPerSqIn: 450,
      careInstructions: 'Professional carpet clean only. Vacuum gently without beater bar. Rotate annually to balance sunlight exposure.'
    },
    totalStock: 18,
    tags: ['Persian', 'Silk', 'Handmade', 'Luxury', 'Living Room'],
    seo: {
      metaTitle: 'Royal Tabriz Silk & Wool Persian Carpet | Art Wool Carpet Dubai',
      metaDescription: 'Buy authentic hand-knotted Royal Tabriz Persian Silk & Wool carpet in Dubai. Craftsmanship from Tabriz with pure Ghazni wool & natural silk accents.',
      ogImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      keywords: ['Persian Carpet', 'Tabriz Rug', 'Silk Carpet Dubai', 'Hand Knotted Rug', 'Luxury Flooring']
    }
  },
  {
    id: 'prod-002',
    sku: 'AWC-TUR-002',
    barcode: '890123456702',
    name: 'Anatolian Sultan Vintage Turkish Wool Rug',
    nameAr: 'سجادة الأناضول السلطانية التركية الصوفية',
    brand: 'Ottoman Weavers',
    collection: 'Vintage Anatolian Heritage',
    category: 'Turkish Carpets',
    subcategory: 'Handmade Vintage Wool',
    shortDescription: 'Authentic Turkish Anatolian rug with washed vintage patina and geometric tribal motifs.',
    description: 'Directly sourced from Gaziantep weaving workshops, the Anatolian Sultan Rug embodies centuries of Turkish textile art. Washed with natural mountain springs for an understated distressed vintage look that complements both modern minimalism and classical interiors.',
    status: 'In Stock',
    basePrice: 1950,
    pricePerSqFt: 81.25,
    discountPercentage: 20,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: false,
    isFlashSale: true,
    rating: 4.8,
    reviewCount: 24,
    images: [
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
      { id: 'sz-5x7', label: '5 × 7 ft', widthFeet: 5, lengthFeet: 7, areaSqFt: 35, priceMultiplier: 1.4 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 2.0 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 2.9 },
      { id: 'sz-9x12', label: '9 × 12 ft', widthFeet: 9, lengthFeet: 12, areaSqFt: 108, priceMultiplier: 3.8 }
    ],
    specifications: {
      material: '100% Anatolian Virgin Wool on Cotton Warp',
      woolType: 'Organic Anatolian Virgin Wool',
      weavingMethod: 'Handmade',
      origin: 'Gaziantep, Turkey',
      pattern: 'Geometric Tribal Star & Oushak Palms',
      primaryColor: 'Terracotta Rust',
      secondaryColors: ['Sage Green', 'Distressed Ochre', 'Charcoal'],
      shape: 'Rectangular',
      pileHeightMm: 7.0,
      thicknessMm: 9,
      weightKg: 14.0,
      knotDensityPerSqIn: 280,
      careInstructions: 'Spot clean with mild soapy water. Professional dry clean recommended.'
    },
    totalStock: 12,
    tags: ['Turkish', 'Vintage', 'Anatolian', 'Distressed', 'Terracotta']
  },
  {
    id: 'prod-003',
    sku: 'AWC-NZW-003',
    barcode: '890123456703',
    name: 'Nordic Organic Plush Wool Carpet',
    nameAr: 'سجادة نورديك الناعمة من الصوف النيوزيلندي',
    brand: 'Art Wool Modern',
    collection: 'Scandinavian Comfort',
    category: 'Wool Carpets',
    subcategory: 'Hand-Tufted Plush',
    shortDescription: 'Ultra-soft 100% New Zealand high-density wool carpet for cozy minimalist bedrooms.',
    description: 'Sink your feet into pure un-dyed New Zealand wool luxury. The Nordic Organic Plush carpet offers exceptional thermal insulation, natural sound dampening, and hypoallergenic properties. Designed for serene master bedrooms and modern lounge sanctuaries.',
    status: 'In Stock',
    basePrice: 1600,
    pricePerSqFt: 66.6,
    discountPercentage: 10,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: true,
    isFlashSale: false,
    rating: 5.0,
    reviewCount: 42,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-5x7', label: '5 × 7 ft', widthFeet: 5, lengthFeet: 7, areaSqFt: 35, priceMultiplier: 1.0 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 1.5 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 2.2 },
      { id: 'sz-9x12', label: '9 × 12 ft', widthFeet: 9, lengthFeet: 12, areaSqFt: 108, priceMultiplier: 2.9 },
      { id: 'sz-10x14', label: '10 × 14 ft', widthFeet: 10, lengthFeet: 14, areaSqFt: 140, priceMultiplier: 3.7 }
    ],
    specifications: {
      material: '100% Pure New Zealand Fleece Wool',
      woolType: 'Extra-Soft Fleece Wool (36 Micron)',
      weavingMethod: 'Hand-Tufted',
      origin: 'Auckland & Bhadohi Artisan Studio',
      pattern: 'Solid Neutral Micro-Texture',
      primaryColor: 'Cream Oatmeal',
      secondaryColors: ['Natural Warm Gray', 'Soft Taupe'],
      shape: 'Rectangular',
      pileHeightMm: 18.0,
      thicknessMm: 22,
      weightKg: 22.0,
      knotDensityPerSqIn: 320,
      careInstructions: 'Regular vacuuming using suction only. Blot spills immediately with clean dry cloth.'
    },
    totalStock: 25,
    tags: ['Wool', 'New Zealand', 'Plush', 'Bedroom', 'Minimalist']
  },
  {
    id: 'prod-004',
    sku: 'AWC-MOD-004',
    barcode: '890123456704',
    name: 'Abstract Horizon Metallic Viscose & Wool Rug',
    nameAr: 'سجادة الأفق التجريدية الذهبية الحديثة',
    brand: 'Art Wool Modern',
    collection: 'Contemporary Architectural',
    category: 'Modern Carpets',
    subcategory: 'Machine-Made Luxury',
    shortDescription: 'Striking abstract wave pattern with gold viscose sheen and charcoal wool depth.',
    description: 'Designed in Dubai for contemporary luxury villas and high-rise apartments, the Abstract Horizon combines high-luster viscose silk filaments with rich charcoal wool yarns. Its shimmering metallic patina catches light beautifully throughout the day.',
    status: 'In Stock',
    basePrice: 1450,
    pricePerSqFt: 60.4,
    discountPercentage: 0,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    isFlashSale: false,
    rating: 4.7,
    reviewCount: 19,
    images: [
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-5x7', label: '5 × 7 ft', widthFeet: 5, lengthFeet: 7, areaSqFt: 35, priceMultiplier: 1.0 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 1.48 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 2.1 },
      { id: 'sz-9x12', label: '9 × 12 ft', widthFeet: 9, lengthFeet: 12, areaSqFt: 108, priceMultiplier: 2.8 }
    ],
    specifications: {
      material: '60% Soft Viscose Silk, 40% New Zealand Wool',
      weavingMethod: 'Machine-Made',
      origin: 'Gaziantep, Turkey',
      pattern: 'Abstract Marble Fluid Waves',
      primaryColor: 'Charcoal Gold',
      secondaryColors: ['Shimmering Champagne', 'Graphite'],
      shape: 'Rectangular',
      pileHeightMm: 11.0,
      thicknessMm: 14,
      weightKg: 16.5,
      careInstructions: 'Dry clean recommended. Keep away from excessive moisture due to viscose content.'
    },
    totalStock: 30,
    tags: ['Modern', 'Abstract', 'Gold', 'Contemporary', 'Viscose']
  },
  {
    id: 'prod-005',
    sku: 'AWC-PRY-005',
    barcode: '890123456705',
    name: 'Al-Mehrab Luxury Velvet Prayer Carpet (Single / Multi Roll)',
    nameAr: 'سجادة المحراب الفاخرة للصلاة (فردي / رول للمساجد)',
    brand: 'Art Wool Sanctity',
    collection: 'Mosque & Home Sanctity',
    category: 'Prayer Carpets',
    subcategory: 'Orthopedic Cushion Velvet',
    shortDescription: 'High-density orthopedic memory foam prayer carpet with arched Mihrab embroidery.',
    description: 'Engineered specifically to support knees and joints during prostration. Features high-density memory foam padding encased in velvet-soft wool blend pile. Also available in continuous rolls for mosques and majlis prayer halls.',
    status: 'In Stock',
    basePrice: 350,
    pricePerSqFt: 35.0,
    discountPercentage: 10,
    isFeatured: true,
    isNewArrival: false,
    isBestSeller: true,
    isFlashSale: false,
    rating: 4.9,
    reviewCount: 88,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-single', label: '2.6 × 4.5 ft (Single Person)', widthFeet: 2.6, lengthFeet: 4.5, areaSqFt: 11.7, priceMultiplier: 1.0 },
      { id: 'sz-majlis-4', label: '2.6 × 18 ft (4 Person Majlis)', widthFeet: 2.6, lengthFeet: 18, areaSqFt: 46.8, priceMultiplier: 3.8 },
      { id: 'sz-mosque-roll', label: '4 × 30 ft (Mosque Roll Custom)', widthFeet: 4, lengthFeet: 30, areaSqFt: 120, priceMultiplier: 8.5 }
    ],
    specifications: {
      material: 'Dense Velvet Polyester & Micro-Wool Fleece with Orthopedic Foam',
      weavingMethod: 'Machine-Made',
      origin: 'Madinah & Turkey Co-Production',
      pattern: 'Traditional Mihrab Arch & Arabesque Floral',
      primaryColor: 'Emerald Green',
      secondaryColors: ['Metallic Gold Border', 'Deep Sapphire Navy'],
      shape: 'Rectangular',
      pileHeightMm: 15.0,
      thicknessMm: 20,
      weightKg: 3.2,
      careInstructions: 'Spot clean with carpet foam shampoo. Non-slip latex backing for marble flooring safety.'
    },
    totalStock: 100,
    tags: ['Prayer', 'Mihrab', 'Orthopedic', 'Mosque', 'Green Gold']
  },
  {
    id: 'prod-006',
    sku: 'AWC-OFC-006',
    barcode: '890123456706',
    name: 'Executive Commercial Heavy-Duty Loop Carpet Tile',
    nameAr: 'بلاط السجاد التجاري للمكاتب والشركات شديد التحمل',
    brand: 'Art Wool Commercial',
    collection: 'Corporate Flooring Solutions',
    category: 'Office Carpets',
    subcategory: 'Commercial Carpet Tile & Rolls',
    shortDescription: 'Fire-retardant, stain-resistant, acoustic-dampening carpet tiles for corporate offices.',
    description: 'Designed for high-traffic corporate headquarters, financial institutions, and commercial spaces. Constructed with solution-dyed nylon fibers with reinforced bitumen cushion backing for extreme durability and heavy castor wheel resistance.',
    status: 'In Stock',
    basePrice: 85, // per tile box or sq meter
    pricePerSqFt: 7.0,
    discountPercentage: 5,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: false,
    isFlashSale: false,
    rating: 4.6,
    reviewCount: 15,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-box-20', label: 'Box of 20 Tiles (50x50 cm / 53.8 sq ft)', widthFeet: 7.3, lengthFeet: 7.3, areaSqFt: 53.8, priceMultiplier: 1.0 },
      { id: 'sz-roll-bulk', label: 'Commercial Bulk Roll (12 × 50 ft)', widthFeet: 12, lengthFeet: 50, areaSqFt: 600, priceMultiplier: 9.5 }
    ],
    specifications: {
      material: '100% BCF Solution Dyed Nylon 6.6 with Bitumen Backing',
      weavingMethod: 'Machine-Made',
      origin: 'Belgium',
      pattern: 'Linear Heathered Stipple',
      primaryColor: 'Executive Slate Gray',
      secondaryColors: ['Midnight Charcoal', 'Cobalt Accent'],
      shape: 'Square',
      pileHeightMm: 4.5,
      thicknessMm: 7.5,
      weightKg: 24.0,
      careInstructions: 'Commercial extraction cleaning. Standard vacuuming.'
    },
    totalStock: 200,
    tags: ['Office', 'Commercial', 'Carpet Tile', 'Slate', 'Heavy Duty']
  },
  {
    id: 'prod-007',
    sku: 'AWC-OUT-007',
    barcode: '890123456707',
    name: 'Patio WeatherShield Outdoor Geometric Flat-Weave',
    nameAr: 'سجادة الفناء والحدائق الخارجية المقاومة للعوامل الجوية',
    brand: 'Art Wool Outdoor',
    collection: 'Terrace & Resort Living',
    category: 'Outdoor Carpets',
    subcategory: 'All-Weather Flat Weave',
    shortDescription: 'UV-stabilized, mold-resistant flat-weave rug designed for luxury terraces and poolside decks.',
    description: 'Transform outdoor patios, pool decks, and garden gazebos with WeatherShield technology. Resistant to sun fading, rainwater, bleach cleaning, and heavy foot traffic while providing soft underfoot comfort.',
    status: 'In Stock',
    basePrice: 890,
    pricePerSqFt: 37.0,
    discountPercentage: 15,
    isFeatured: false,
    isNewArrival: true,
    isBestSeller: false,
    isFlashSale: true,
    rating: 4.7,
    reviewCount: 16,
    images: [
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 1.8 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 2.5 }
    ],
    specifications: {
      material: '100% Polypropylene UV-Stabilized Yarns',
      weavingMethod: 'Flat-Weave',
      origin: 'Turkey',
      pattern: 'Modern Diamond Lattice',
      primaryColor: 'Sand Beige',
      secondaryColors: ['Ocean Navy', 'Off-White'],
      shape: 'Rectangular',
      pileHeightMm: 3.0,
      thicknessMm: 5.0,
      weightKg: 8.5,
      careInstructions: 'Hose off with water and outdoor detergent. Air dry under sun.'
    },
    totalStock: 35,
    tags: ['Outdoor', 'Patio', 'Weatherproof', 'UV Resistant', 'Flat Weave']
  },
  {
    id: 'prod-008',
    sku: 'AWC-KID-008',
    barcode: '890123456708',
    name: 'Safekids Soft Touch Safari Adventure Nursery Rug',
    nameAr: 'سجادة غرف الأطفال الآمنة والناعمة بمتنزاه السفاري',
    brand: 'Art Wool Kids',
    collection: 'Junior Discovery',
    category: 'Kids Carpets',
    subcategory: 'Hypoallergenic Plush Kids',
    shortDescription: 'Super-soft, non-toxic, anti-stain play rug with playful animal illustrations.',
    description: 'Designed with maximum child safety in mind. Crafted from hypoallergenic OEKO-TEX certified micro-polyester yarns with non-slip rubberized backing. Washable, stain-proof, and extra padded for toddler playtime.',
    status: 'In Stock',
    basePrice: 650,
    pricePerSqFt: 32.5,
    discountPercentage: 10,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    isFlashSale: false,
    rating: 4.9,
    reviewCount: 31,
    images: [
      'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
      { id: 'sz-5x7', label: '5 × 7 ft', widthFeet: 5, lengthFeet: 7, areaSqFt: 35, priceMultiplier: 1.45 },
      { id: 'sz-round-5', label: '5 ft Round', widthFeet: 5, lengthFeet: 5, areaSqFt: 19.6, priceMultiplier: 1.1 }
    ],
    specifications: {
      material: '100% OEKO-TEX Micro-Polyester Velvet Plush',
      weavingMethod: 'Machine-Made',
      origin: 'Turkey',
      pattern: 'Illustrative Safari Lions & Giraffes',
      primaryColor: 'Soft Mustard & Cream',
      secondaryColors: ['Sage Green', 'Dusty Blue'],
      shape: 'Rectangular',
      pileHeightMm: 12.0,
      thicknessMm: 16.0,
      weightKg: 6.2,
      careInstructions: 'Machine washable on gentle cold cycle. Tumble dry low or air dry.'
    },
    totalStock: 40,
    tags: ['Kids', 'Nursery', 'Washable', 'Soft', 'Safari'],
    seo: {
      metaTitle: 'Safekids Soft Touch Safari Nursery Rug | Art Wool Carpet',
      metaDescription: 'Hypoallergenic, washable kids play rug with non-slip rubberized backing and soft plush texture. OEKO-TEX certified in Dubai.',
      ogImage: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1000&q=80',
      keywords: ['Kids Rug', 'Nursery Carpet Dubai', 'Washable Play Rug', 'Hypoallergenic Carpet']
    }
  },
  {
    id: 'prod-009',
    sku: 'AWC-ISF-009',
    barcode: '890123456709',
    name: 'Imperial Isfahan Pure Silk Medallion Heirloom Carpet',
    nameAr: 'سجادة أصفهان الملكية الحريرية النادرة',
    brand: 'Art Wool Heritage',
    collection: 'Persian Imperial Masterpiece',
    category: 'Persian Carpets',
    subcategory: 'Pure Natural Mulberry Silk',
    shortDescription: 'Museum-grade 100% natural Mulberry silk Isfahan carpet with 600 KPSI knot density.',
    description: 'An irreplaceable masterpiece of Persian weaving heritage. Woven entirely in natural mulberry silk on a pure silk foundation, this Isfahan carpet features intricately detailed Shah Abbasi flowers surrounding a radiant central star medallion.',
    status: 'In Stock',
    basePrice: 5200,
    pricePerSqFt: 216.6,
    discountPercentage: 10,
    isFeatured: true,
    isNewArrival: true,
    isBestSeller: true,
    isFlashSale: false,
    rating: 5.0,
    reviewCount: 14,
    images: [
      'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-4x6', label: '4 × 6 ft', widthFeet: 4, lengthFeet: 6, areaSqFt: 24, priceMultiplier: 1.0 },
      { id: 'sz-6x9', label: '6 × 9 ft', widthFeet: 6, lengthFeet: 9, areaSqFt: 54, priceMultiplier: 2.2 },
      { id: 'sz-8x10', label: '8 × 10 ft', widthFeet: 8, lengthFeet: 10, areaSqFt: 80, priceMultiplier: 3.2 }
    ],
    specifications: {
      material: '100% Pure Mulberry Silk on Silk Warp & Weft',
      woolType: 'Pure Silk',
      weavingMethod: 'Hand-Knotted',
      origin: 'Isfahan, Iran',
      pattern: 'Shah Abbasi Floral Medallion',
      primaryColor: 'Imperial Cobalt Blue',
      secondaryColors: ['Ivory Gold', 'Rose Cream', 'Emerald'],
      shape: 'Rectangular',
      pileHeightMm: 6.0,
      thicknessMm: 8.0,
      weightKg: 12.0,
      knotDensityPerSqIn: 600,
      careInstructions: 'Museum preservation care only. Professional silk carpet specialist washing.'
    },
    totalStock: 5,
    tags: ['Pure Silk', 'Isfahan', 'Museum Grade', 'Heirloom', 'Persian'],
    seo: {
      metaTitle: 'Imperial Isfahan Pure Silk Heirloom Carpet | Art Wool Dubai',
      metaDescription: 'Discover museum-grade 100% pure silk Isfahan Persian carpet in Dubai. Woven with 600 KPSI knot density for true royal luxury.',
      ogImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1000&q=80',
      keywords: ['Isfahan Silk Carpet', 'Pure Silk Rug Dubai', 'Hand Knotted Silk', 'Persian Heirloom']
    }
  },
  {
    id: 'prod-010',
    sku: 'AWC-HER-010',
    barcode: '890123456710',
    name: 'Heriz Geometric Tribal Wool Grand Runner',
    nameAr: 'ممر سجادة هريز الهندسية الصوفية الفاخرة',
    brand: 'Art Wool Heritage',
    collection: 'Tribal Masterworks',
    category: 'Wool Carpets',
    subcategory: 'Hand-Knotted Runner',
    shortDescription: 'Durable Northwest Persian Heriz runner with bold geometric medallion motifs.',
    description: 'Renowned for their indestructible weave and bold artistic geometry, Heriz carpets are crafted from copper-rich mountain wool that yields brilliant crimson and navy indigo colors. Perfect for grand entrance hallways and long corridors.',
    status: 'In Stock',
    basePrice: 1800,
    pricePerSqFt: 75.0,
    discountPercentage: 15,
    isFeatured: false,
    isNewArrival: false,
    isBestSeller: true,
    isFlashSale: false,
    rating: 4.8,
    reviewCount: 22,
    images: [
      'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80'
    ],
    roomImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    sizes: [
      { id: 'sz-runner-2.5x10', label: '2.5 × 10 ft Runner', widthFeet: 2.5, lengthFeet: 10, areaSqFt: 25, priceMultiplier: 1.0 },
      { id: 'sz-runner-3x12', label: '3 × 12 ft Runner', widthFeet: 3, lengthFeet: 12, areaSqFt: 36, priceMultiplier: 1.4 },
      { id: 'sz-runner-3x16', label: '3 × 16 ft Runner', widthFeet: 3, lengthFeet: 16, areaSqFt: 48, priceMultiplier: 1.8 }
    ],
    specifications: {
      material: '100% Mountain Virgin Wool on Heavy Cotton Foundation',
      woolType: 'High-Lanolin Mountain Wool',
      weavingMethod: 'Hand-Knotted',
      origin: 'Heriz, Iran',
      pattern: 'Geometric Angular Star Medallion',
      primaryColor: 'Terracotta Crimson',
      secondaryColors: ['Midnight Indigo', 'Antique Ivory'],
      shape: 'Runner',
      pileHeightMm: 11.0,
      thicknessMm: 14.0,
      weightKg: 15.0,
      knotDensityPerSqIn: 220,
      careInstructions: 'Vacuum weekly. Spot clean with wool-safe detergent.'
    },
    totalStock: 14,
    tags: ['Runner', 'Heriz', 'Tribal', 'Hallway', 'Wool'],
    seo: {
      metaTitle: 'Heriz Geometric Tribal Wool Grand Runner | Art Wool Carpet',
      metaDescription: 'Authentic hand-knotted Heriz wool runner for luxury hallways and corridors in Dubai. Heavy mountain wool with crimson and indigo dyes.',
      ogImage: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?auto=format&fit=crop&w=1000&q=80',
      keywords: ['Heriz Runner', 'Corridor Rug Dubai', 'Handmade Wool Runner', 'Hallway Carpet']
    }
  }
];

export const INITIAL_WAREHOUSES: Warehouse[] = [
  {
    id: 'wh-01',
    code: 'DXB-MAIN',
    name: 'Dubai Central Warehouse',
    location: 'Al Quoz Industrial Area 3, Street 18',
    city: 'Dubai',
    capacitySqFt: 50000,
    managerName: 'Rashid Al-Maktoum',
    phone: '+971 4 388 9100'
  },
  {
    id: 'wh-02',
    code: 'AUH-HUB',
    name: 'Abu Dhabi Logistics Hub',
    location: 'Mussafah Industrial Zone M-12',
    city: 'Abu Dhabi',
    capacitySqFt: 35000,
    managerName: 'Tariq Mansoor',
    phone: '+971 2 554 1230'
  },
  {
    id: 'wh-03',
    code: 'SHJ-STORE',
    name: 'Sharjah Showroom & Depot',
    location: 'King Faisal Street, Near Gold Souk',
    city: 'Sharjah',
    capacitySqFt: 20000,
    managerName: 'Khurram Shah',
    phone: '+971 6 572 8844'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'cust-101',
    name: 'Sheikh Khalid Al-Qasimi',
    email: 'khalid.qasimi@royalpalace.ae',
    phone: '+971 50 112 3456',
    group: 'VIP',
    discountPercentage: 20,
    creditLimitAED: 100000,
    outstandingBalanceAED: 12500,
    totalOrders: 8,
    totalSpentAED: 145000,
    addresses: [
      {
        id: 'addr-01',
        title: 'Emirates Hills Villa 42',
        fullName: 'Khalid Al-Qasimi',
        mobile: '+971 50 112 3456',
        addressLine: 'Villa 42, Street 12, Sector E, Emirates Hills',
        city: 'Dubai',
        area: 'Emirates Hills',
        country: 'United Arab Emirates',
        isDefault: true
      }
    ]
  },
  {
    id: 'cust-102',
    name: 'Habtoor Grand Interior Design LLC',
    email: 'procurement@habtoordesign.ae',
    phone: '+971 4 456 7890',
    group: 'Wholesale',
    discountPercentage: 25,
    creditLimitAED: 250000,
    outstandingBalanceAED: 48000,
    totalOrders: 14,
    totalSpentAED: 380000,
    addresses: [
      {
        id: 'addr-02',
        title: 'Corporate Office',
        fullName: 'Sarih Najjar (Procurement Director)',
        mobile: '+971 52 987 6543',
        addressLine: 'Suite 2401, Al Habtoor Business Tower, Marina',
        city: 'Dubai',
        area: 'Dubai Marina',
        country: 'United Arab Emirates',
        isDefault: true
      }
    ]
  },
  {
    id: 'cust-103',
    name: 'Fatima Al-Zahra',
    email: 'fatima.zahra@gmail.com',
    phone: '+971 55 443 2100',
    group: 'Retail',
    discountPercentage: 0,
    creditLimitAED: 0,
    outstandingBalanceAED: 0,
    totalOrders: 2,
    totalSpentAED: 4750,
    addresses: [
      {
        id: 'addr-03',
        title: 'Home',
        fullName: 'Fatima Al-Zahra',
        mobile: '+971 55 443 2100',
        addressLine: 'Apartment 1204, Sunset Tower, Al Majaz 3',
        city: 'Sharjah',
        area: 'Al Majaz',
        country: 'United Arab Emirates',
        isDefault: true
      }
    ]
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-8801',
    orderNumber: 'AWC-2026-8801',
    customerId: 'cust-101',
    customerName: 'Sheikh Khalid Al-Qasimi',
    customerEmail: 'khalid.qasimi@royalpalace.ae',
    customerPhone: '+971 50 112 3456',
    items: [
      {
        id: 'item-1',
        productId: 'prod-001',
        product: INITIAL_PRODUCTS[0],
        selectedSize: INITIAL_PRODUCTS[0].sizes[3], // 8x10
        quantity: 2,
        unitPrice: 7378
      }
    ],
    shippingAddress: INITIAL_CUSTOMERS[0].addresses[0],
    deliveryMethod: 'Express',
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    orderStatus: 'Out for Delivery',
    trackingNumber: 'TRK-DXB-99881',
    subtotalAED: 14756,
    discountAED: 2951,
    shippingFeeAED: 150,
    taxAED: 590,
    totalAED: 12545,
    createdAt: '2026-08-08T14:30:00Z',
    updatedAt: '2026-08-09T08:15:00Z',
    notes: 'Please call recipient 1 hour prior to villa white-glove installation.'
  },
  {
    id: 'ord-8802',
    orderNumber: 'AWC-2026-8802',
    customerId: 'cust-103',
    customerName: 'Fatima Al-Zahra',
    customerEmail: 'fatima.zahra@gmail.com',
    customerPhone: '+971 55 443 2100',
    items: [
      {
        id: 'item-2',
        productId: 'prod-003',
        product: INITIAL_PRODUCTS[2],
        selectedSize: INITIAL_PRODUCTS[2].sizes[1], // 6x9
        quantity: 1,
        unitPrice: 2160
      }
    ],
    shippingAddress: INITIAL_CUSTOMERS[2].addresses[0],
    deliveryMethod: 'Standard',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending',
    orderStatus: 'Confirmed',
    trackingNumber: 'TRK-SHJ-44120',
    subtotalAED: 2160,
    discountAED: 0,
    shippingFeeAED: 50,
    taxAED: 108,
    totalAED: 2318,
    createdAt: '2026-08-09T06:10:00Z',
    updatedAt: '2026-08-09T06:10:00Z'
  }
];

export const INITIAL_QUOTATIONS: CustomCarpetRequest[] = [
  {
    id: 'req-501',
    requestNumber: 'RFQ-2026-0091',
    customerName: 'Burj Al Arab Suite Renovation',
    email: 'interiors@jumeirah.com',
    phone: '+971 4 301 7777',
    projectType: 'Hotel',
    lengthFt: 24,
    widthFt: 18,
    totalSqFt: 432,
    shape: 'Rectangular with Custom Cutouts',
    materialPreference: '100% Mulberry Silk & New Zealand Wool',
    colorPalette: 'Royal Gold & Deep Navy Blue',
    designStyle: 'Custom Classical Damask Pattern',
    estimatedBudgetAED: 65000,
    status: 'Pending Review',
    notes: 'Requires flame-retardant hospitality certification and anti-slip backing.',
    createdAt: '2026-08-07T11:20:00Z'
  },
  {
    id: 'req-502',
    requestNumber: 'RFQ-2026-0088',
    customerName: 'Al Hamra Grand Mosque Committee',
    email: 'admin@alhamramosque.ae',
    phone: '+971 7 244 8899',
    projectType: 'Mosque',
    lengthFt: 120,
    widthFt: 40,
    totalSqFt: 4800,
    shape: 'Continuous Roll Arch Rows',
    materialPreference: 'High Density Orthopedic Wool Blend',
    colorPalette: 'Imperial Emerald Green with Gold Mihrab Lines',
    designStyle: 'Traditional Ottoman Arabesque',
    estimatedBudgetAED: 180000,
    status: 'Quotation Sent',
    quotedPriceAED: 168000,
    notes: 'Quotation sent including installation and underlay padding.',
    createdAt: '2026-08-04T09:15:00Z'
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-01',
    name: 'Tabriz Master Weavers Co.',
    code: 'SUP-IRN-01',
    contactPerson: 'Ahmad Rezaian',
    email: 'orders@tabrizweavers.ir',
    phone: '+98 41 3555 1234',
    country: 'Iran',
    productsSupplied: ['Persian Tabriz Carpets', 'Kashan Silk Carpets'],
    outstandingBalanceAED: 35000
  },
  {
    id: 'sup-02',
    name: 'Gaziantep Carpet Industries AS',
    code: 'SUP-TUR-02',
    contactPerson: 'Mehmet Yilmaz',
    email: 'export@gaziantepcarpet.com.tr',
    phone: '+90 342 338 9000',
    country: 'Turkey',
    productsSupplied: ['Anatolian Vintage Rugs', 'Modern Viscose Carpets', 'Outdoor Flatweave'],
    outstandingBalanceAED: 18500
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-01',
    timestamp: '2026-08-09T09:12:00Z',
    userRole: 'Super Admin',
    userName: 'Manager Ahmed (Migdigit)',
    action: 'PRICE_UPDATE',
    details: 'Updated price for Royal Tabriz Silk & Wool (SKU: AWC-PER-001) base price to AED 2,800',
    ipAddress: '194.170.21.14'
  },
  {
    id: 'log-02',
    timestamp: '2026-08-09T07:45:00Z',
    userRole: 'Warehouse Manager',
    userName: 'Rashid Al-Maktoum',
    action: 'STOCK_TRANSFER',
    details: 'Transferred 5 units of SKU: AWC-PRY-005 from DXB-MAIN to SHJ-STORE',
    ipAddress: '194.170.22.88'
  }
];
