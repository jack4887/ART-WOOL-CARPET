export type Language = 'en' | 'ar' | 'ur';

export type Currency = 'AED' | 'USD' | 'SAR' | 'EUR' | 'GBP';

export interface CarpetSize {
  id: string;
  label: string; // e.g. "8 x 10 ft"
  widthFeet: number;
  lengthFeet: number;
  areaSqFt: number;
  priceMultiplier: number;
  stockByWarehouse?: Record<string, number>;
}

export interface CarpetSpecification {
  material: string; // e.g., "100% New Zealand Wool", "Silk Blend", "Bamboo Silk"
  woolType?: string; // e.g., "Hand-spun Ghazni Wool"
  weavingMethod: 'Handmade' | 'Hand-Knotted' | 'Hand-Tufted' | 'Machine-Made' | 'Flat-Weave';
  origin: string; // e.g., "Tabriz, Iran", "Gaziantep, Turkey", "Bhadohi, India"
  pattern: string; // e.g., "Medallion", "Geometric", "Abstract", "Floral"
  primaryColor: string;
  secondaryColors: string[];
  shape: 'Rectangular' | 'Runner' | 'Round' | 'Square' | 'Custom';
  pileHeightMm: number;
  thicknessMm: number;
  weightKg: number;
  knotDensityPerSqIn?: number;
  careInstructions: string;
}

export interface SeoMetadata {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
  keywords?: string[];
}

export interface AdminNotification {
  id: string;
  type: 'order' | 'inventory' | 'quotation' | 'customer' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  orderId?: string;
  channelSent?: ('Email' | 'SMS')[];
}

export interface SentMessageLog {
  id: string;
  type: 'Email' | 'SMS';
  recipientName: string;
  recipientContact: string; // email address or phone number
  subject?: string;
  body: string;
  timestamp: string;
  orderNumber?: string;
  status: 'Delivered' | 'Sent' | 'Failed';
}

export interface CategoryEntity {
  id: string;
  name: string;
  nameAr?: string;
  code: string;
  description: string;
  iconName?: string;
  imageUrl?: string;
  isActive: boolean;
}

export interface BrandEntity {
  id: string;
  name: string;
  originCountry: string;
  logoUrl?: string;
  website?: string;
  description: string;
  isActive: boolean;
}

export interface WeavingTypeEntity {
  id: string;
  name: string;
  knotDensityRange?: string;
  careLevel: 'Easy' | 'Moderate' | 'Specialist Museum Care';
  description: string;
  isActive: boolean;
}

export interface ColorPaletteEntity {
  id: string;
  name: string;
  hexCode: string;
  secondaryHex?: string;
  family: 'Warm' | 'Cool' | 'Neutral' | 'Jewel' | 'Earth';
  description?: string;
  isActive: boolean;
}

export interface ProductImageRole {
  url: string;
  role: 'Primary' | 'Gallery' | '360° Spin' | 'Lifestyle' | 'Close-Up';
  altText?: string;
  caption?: string;
}

export interface MaterialCompositionItem {
  material: string;
  percentage: number;
}

export interface Product {
  id: string;
  sku: string;
  barcode: string;
  name: string;
  nameAr?: string;
  brand: string;
  brandId?: string;
  collection: string;
  category: string; // e.g. "Persian Carpets", "Wool Carpets"
  categoryId?: string;
  subcategory: string;
  weavingTypeId?: string;
  colorPaletteId?: string;
  description: string;
  descriptionAr?: string;
  shortDescription: string;
  shortDescriptionAr?: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Pre-Order';
  basePrice: number; // Base price for standard smallest size in AED
  pricePerSqFt: number; // For custom sizing
  salePrice?: number;
  wholesalePrice?: number;
  vipPrice?: number;
  discountPercentage?: number;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
  rating: number;
  reviewCount: number;
  images: string[];
  imageRoles?: ProductImageRole[];
  roomImage?: string;
  sizes: CarpetSize[];
  specifications: CarpetSpecification;
  materialComposition?: MaterialCompositionItem[];
  backingMaterial?: string;
  designEra?: string;
  sustainabilityTags?: string[];
  lowStockThreshold?: number;
  warehouseLocation?: string;
  supplierInfo?: string;
  totalStock: number;
  tags: string[];
  seo?: SeoMetadata;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  selectedSize: CarpetSize;
  isCustomSize?: boolean;
  customWidthFt?: number;
  customLengthFt?: number;
  calculatedSqFt?: number;
  selectedColor?: string;
  quantity: number;
  unitPrice: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  group: 'Retail' | 'Wholesale' | 'VIP' | 'Corporate';
  discountPercentage: number;
  creditLimitAED?: number;
  outstandingBalanceAED?: number;
  totalOrders: number;
  totalSpentAED: number;
  addresses: Address[];
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  mobile: string;
  addressLine: string;
  city: 'Dubai' | 'Abu Dhabi' | 'Sharjah' | 'Ajman' | 'RAK' | 'Fujairah' | 'UAQ' | string;
  area: string;
  country: string;
  isDefault?: boolean;
}

export interface PaymentDetails {
  transactionId?: string;
  gatewayUsed?: string;
  merchantAccount?: string;
  cardBrand?: 'Visa' | 'Mastercard' | 'AMEX' | 'Mada' | string;
  lastFourDigits?: string;
  threeDSecureStatus?: '3DS2_AUTHENTICATED' | 'FRICTIONLESS_PASS' | 'BYPASSED' | 'FAILED' | string;
  riskScore?: number;
  gatewayFeeAED?: number;
  netPayoutAED?: number;
  vatAmountAED?: number;
  receiptNumber?: string;
  webhookDelivered?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. "AWC-2026-8801"
  customerId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: CartItem[];
  shippingAddress: Address;
  deliveryMethod: 'Standard' | 'Express' | 'Store Pickup' | 'Scheduled';
  paymentMethod: 'Credit Card' | 'Apple Pay' | 'Cash on Delivery' | 'Bank Transfer';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  orderStatus: 'Order Received' | 'Confirmed' | 'Processing' | 'Packed' | 'Dispatched' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  trackingNumber: string;
  subtotalAED: number;
  discountAED: number;
  shippingFeeAED: number;
  taxAED: number; // e.g., 5% VAT in UAE
  totalAED: number;
  paymentDetails?: PaymentDetails;
  createdAt: string;
  updatedAt: string;
  notes?: string;
}

export interface CustomCarpetRequest {
  id: string;
  requestNumber: string;
  customerName: string;
  email: string;
  phone: string;
  projectType: 'Villa' | 'Hotel' | 'Mosque' | 'Office' | 'Residential' | 'Other';
  lengthFt: number;
  widthFt: number;
  totalSqFt: number;
  shape: string;
  materialPreference: string;
  colorPalette: string;
  designStyle: string;
  estimatedBudgetAED?: number;
  status: 'Pending Review' | 'Quotation Sent' | 'Approved' | 'In Production' | 'Rejected';
  quotedPriceAED?: number;
  notes?: string;
  createdAt: string;
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  location: string;
  city: string;
  capacitySqFt: number;
  managerName: string;
  phone: string;
}

export interface WarehouseStock {
  warehouseId: string;
  productId: string;
  sizeId: string;
  stockQty: number;
}

export interface StockTransfer {
  id: string;
  transferNumber: string;
  fromWarehouseId: string;
  toWarehouseId: string;
  productId: string;
  sizeLabel: string;
  quantity: number;
  status: 'Pending' | 'Completed' | 'Cancelled';
  transferDate: string;
}

export interface Supplier {
  id: string;
  name: string;
  code: string;
  contactPerson: string;
  email: string;
  phone: string;
  country: string;
  productsSupplied: string[];
  outstandingBalanceAED: number;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  items: {
    productId: string;
    productName: string;
    sizeLabel: string;
    quantity: number;
    unitCostAED: number;
  }[];
  totalCostAED: number;
  status: 'Draft' | 'Sent' | 'Goods Received' | 'Paid';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userRole: string;
  userName: string;
  action: string;
  details: string;
  ipAddress: string;
}

export interface PaymentReceipt {
  id: string;
  receiptNumber: string; // e.g. "REC-2026-0811"
  orderId?: string;
  orderNumber?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  amountAED: number;
  vatAED: number;
  subtotalAED: number;
  paymentMethod: 'Credit Card' | 'Apple Pay' | 'Cash on Delivery' | 'Bank Transfer';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  issuedDate: string;
  trnNumber: string;
  receivedBy: string; // Admin user who processed
  notes?: string;
  itemsSummary: { name: string; qty: number; totalAED: number }[];
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  videoUrl?: string;
  mediaType?: 'image' | 'video';
  categoryTarget?: string;
  isCustomSlide?: boolean;
  isActive?: boolean;
}

export interface CmsBanner {
  id: string;
  title: string;
  titleAr?: string;
  subtitle?: string;
  description: string;
  badge?: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
  position: 'bottom-left' | 'bottom-right' | 'bottom-full' | 'middle';
  isActive: boolean;
  bgColor?: string;
}

export interface ProductChangeLog {
  id: string;
  timestamp: string;
  field: string;
  oldValue: string;
  newValue: string;
}

export interface RugAreaCategory {
  id: string;
  title: string;
  sizeFilterValue: string;
  svgType: 'runner' | '2x3' | '3x5' | '4x6' | '5x7' | '6x9' | '8x10' | '9x12' | '10x14' | 'round' | 'bath' | 'doormat';
  isActive: boolean;
}

export interface RugColorCategory {
  id: string;
  title: string;
  colorFilterValue: string;
  primaryHex: string;
  secondaryHex?: string;
  isSplit: boolean;
  isActive: boolean;
}

export interface ColorGuideCollection {
  id: string;
  title: string;
  colorFilterValue: string;
  primaryHex: string;
  secondaryHex?: string;
  description: string;
  imageUrl: string;
  featuredTags?: string[];
  isActive: boolean;
}

export interface RoomAreaCategoryItem {
  id: string;
  areaTitle: string;
  sizeFilterValue: string;
  imageUrl: string;
  guideAdvice: string;
  badge: string;
  isActive: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  category: string;
  tags: string[];
  isPublished: boolean;
}

export interface GoogleReview {
  id: string;
  authorName: string;
  authorPhoto: string;
  rating: number;
  relativeTime: string;
  text: string;
  verifiedPurchase: boolean;
  location: string;
}

export interface PaymentGatewayConfig {
  stripe: {
    enabled: boolean;
    mode: 'test' | 'live';
    publishableKey: string;
    secretKey: string;
    webhookSecret: string;
    accountId: string;
    merchantName: string;
    currency: 'AED';
    enableApplePay: boolean;
    enableGooglePay: boolean;
  };
  telr: {
    enabled: boolean;
    mode: 'test' | 'live';
    storeId: string;
    authKey: string;
    merchantName: string;
    currency: 'AED';
  };
  ziina: {
    enabled: boolean;
    mode: 'test' | 'live';
    apiKey: string;
    publicToken: string;
    currency: 'AED';
  };
  bankTransfer: {
    enabled: boolean;
    beneficiaryName: string;
    bankName: string;
    accountNumber: string;
    iban: string;
    swiftCode: string;
    branchName: string;
    instructionsEn: string;
    instructionsAr: string;
  };
  cashOnDelivery: {
    enabled: boolean;
    maxLimitAED: number;
    surchargeAED: number;
    requirePhoneVerification: boolean;
    allowCardOnDelivery: boolean;
  };
  general: {
    autoTaxReceipt: boolean;
    vatPercentage: number;
    payoutSchedule: 'Daily' | 'Weekly' | 'Monthly';
    notifyEmailOnPayout: string;
    mysqlSyncStatus: 'Connected' | 'Pending' | 'Error';
    lastSyncTimestamp?: string;
  };
}

export interface MySqlDbConfig {
  host: string;
  port: number;
  user: string;
  database: string;
  ssl: boolean;
  poolLimit: number;
  isConnected: boolean;
  lastTestedAt?: string;
}

export interface SiteSettings {
  announcementText: string;
  hotlinePhone: string;
  whatsappNumber: string;
  supportEmail: string;
  showroomAddress: string;
  freeShippingThresholdAED: number;
  vatPercentage: number;
  trnNumber: string;
  mySqlConfig?: MySqlDbConfig;
  paymentConfig?: PaymentGatewayConfig;
  heroSlides: HeroSlide[];
  bottomBanners?: CmsBanner[];
  rugAreas?: RugAreaCategory[];
  rugColors?: RugColorCategory[];
  colorGuides?: ColorGuideCollection[];
  roomAreaCategories?: RoomAreaCategoryItem[];
  blogPosts?: BlogPost[];
  googleReviews?: GoogleReview[];
}

export interface FilterState {
  searchQuery: string;
  category: string;
  subcategory: string;
  material: string;
  origin: string;
  weavingMethod: string;
  minPrice: number;
  maxPrice: number;
  selectedColor: string;
  selectedSize: string;
  inStockOnly: boolean;
  sortBy: 'recommended' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
}
