import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, CarpetSize, Language, Currency, FilterState, Order, CustomCarpetRequest } from '../types';
import { INITIAL_PRODUCTS } from '../data/mockData';
import { translateProductName, translateProductDescription } from '../utils/translations';

interface StoreContextType {
  products: Product[];
  language: Language;
  setLanguage: (lang: Language) => void;
  currency: Currency;
  setCurrency: (curr: Currency) => void;
  formatPrice: (priceInAED: number) => string;
  getLocalizedProduct: (p: Product) => Product;
  cart: CartItem[];
  addToCart: (product: Product, size: CarpetSize, quantity?: number, customDims?: { widthFt: number; lengthFt: number }) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotalAED: number;
  cartCount: number;
  wishlist: string[]; // Product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  compareList: Product[];
  toggleCompare: (product: Product) => void;
  isInCompare: (productId: string) => boolean;
  clearCompare: () => void;
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  filteredProducts: Product[];
  selectedProductModal: Product | null;
  setSelectedProductModal: (p: Product | null) => void;
  selectedProductDetail: Product | null;
  setSelectedProductDetail: (p: Product | null) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isRoomVisualizerOpen: boolean;
  setIsRoomVisualizerOpen: (open: boolean) => void;
  visualizerProduct: Product | null;
  openRoomVisualizer: (p: Product) => void;
  isCustomQuoteModalOpen: boolean;
  setIsCustomQuoteModalOpen: (open: boolean) => void;
  isCompareModalOpen: boolean;
  setIsCompareModalOpen: (open: boolean) => void;
  isWholesaleModalOpen: boolean;
  setIsWholesaleModalOpen: (open: boolean) => void;
  isTrackingModalOpen: boolean;
  setIsTrackingModalOpen: (open: boolean) => void;
  isMySqlModalOpen: boolean;
  setIsMySqlModalOpen: (open: boolean) => void;
  activeView: 'storefront' | 'admin';
  setActiveView: (view: 'storefront' | 'admin') => void;
  activePageView: 'home' | 'about-us' | 'contact-us' | 'help-faq';
  setActivePageView: (page: 'home' | 'about-us' | 'contact-us' | 'help-faq') => void;
  whatsappMessageBuilder: (product: Product, sizeLabel?: string) => string;
  submitNewOrder: (orderData: Partial<Order>) => Order;
  submitCustomQuoteRequest: (quoteData: Partial<CustomCarpetRequest>) => CustomCarpetRequest;
  ordersList: Order[];
  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;
  isCareGuideModalOpen: boolean;
  setIsCareGuideModalOpen: (open: boolean) => void;
  recentlyViewedProducts: Product[];
  recordRecentlyViewed: (productId: string) => void;
  isLoadingProducts: boolean;
  setIsLoadingProducts: (loading: boolean) => void;
}

const CURRENCY_RATES: Record<Currency, { rate: number; symbol: string; label: string }> = {
  AED: { rate: 1.0, symbol: 'AED ', label: 'UAE Dirham' },
  USD: { rate: 0.27, symbol: '$', label: 'US Dollar' },
  SAR: { rate: 1.02, symbol: 'SAR ', label: 'Saudi Riyal' },
  EUR: { rate: 0.25, symbol: '€', label: 'Euro' },
  GBP: { rate: 0.21, symbol: '£', label: 'British Pound' }
};

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  category: 'All',
  subcategory: 'All',
  material: 'All',
  origin: 'All',
  weavingMethod: 'All',
  minPrice: 0,
  maxPrice: 20000,
  selectedColor: 'All',
  selectedSize: 'All',
  inStockOnly: false,
  sortBy: 'recommended'
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const detectInitialLanguage = (): Language => {
  if (typeof window !== 'undefined' && navigator) {
    const userLang = (navigator.language || (navigator as any).userLanguage || '').toLowerCase();
    if (userLang.startsWith('ar')) return 'ar';
    if (userLang.startsWith('ur')) return 'ur';
  }
  return 'en';
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [language, setLanguage] = useState<Language>(detectInitialLanguage);
  const [currency, setCurrency] = useState<Currency>('AED');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>(['prod-001']);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [filterState, setFilterState] = useState<FilterState>(DEFAULT_FILTERS);

  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(true);

  // Sync products and orders from backend API / MySQL endpoint
  useEffect(() => {
    setIsLoadingProducts(true);
    const timer = setTimeout(() => {
      fetch('/api/products')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.products) && data.products.length > 0) {
            setProducts(data.products);
          }
        })
        .catch(() => console.log('Products loaded from default local dataset'))
        .finally(() => setIsLoadingProducts(false));
    }, 450);
    return () => clearTimeout(timer);
  }, []);
  
  // Modals & Sliders
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isRoomVisualizerOpen, setIsRoomVisualizerOpen] = useState<boolean>(false);
  const [visualizerProduct, setVisualizerProduct] = useState<Product | null>(null);
  const [isCustomQuoteModalOpen, setIsCustomQuoteModalOpen] = useState<boolean>(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState<boolean>(false);
  const [isWholesaleModalOpen, setIsWholesaleModalOpen] = useState<boolean>(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState<boolean>(false);
  const [isMySqlModalOpen, setIsMySqlModalOpen] = useState<boolean>(false);
  const [isCareGuideModalOpen, setIsCareGuideModalOpen] = useState<boolean>(false);

  // Recently Viewed Products
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(['prod-001', 'prod-002', 'prod-003', 'prod-004']);

  const recordRecentlyViewed = (productId: string) => {
    if (!productId) return;
    setRecentlyViewedIds((prev) => {
      const filtered = prev.filter((id) => id !== productId);
      return [productId, ...filtered].slice(0, 4);
    });
  };

  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);
  
  const setSelectedProductDetailWithRecord = (p: Product | null) => {
    setSelectedProductDetail(p);
    if (p) recordRecentlyViewed(p.id);
  };

  const setSelectedProductModalWithRecord = (p: Product | null) => {
    setSelectedProductModal(p);
    if (p) recordRecentlyViewed(p.id);
  };

  const setQuickViewProductWithRecord = (p: Product | null) => {
    setQuickViewProduct(p);
    if (p) recordRecentlyViewed(p.id);
  };
  const [activeView, setActiveView] = useState<'storefront' | 'admin'>('storefront');
  const [activePageView, setActivePageView] = useState<'home' | 'about-us' | 'contact-us' | 'help-faq'>('home');

  // Local Orders state for tracking
  const [ordersList, setOrdersList] = useState<Order[]>([]);

  // RTL language HTML direction sync
  useEffect(() => {
    document.documentElement.dir = language === 'ar' || language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const formatPrice = (priceInAED: number): string => {
    const formatted = Math.round(priceInAED).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    if (language === 'ar') {
      return `${formatted} د.إ`;
    }
    return `AED ${formatted}`;
  };

  const addToCart = (
    product: Product,
    size: CarpetSize,
    quantity = 1,
    customDims?: { widthFt: number; lengthFt: number }
  ) => {
    const isCustom = !!customDims;
    let unitPrice = product.basePrice * size.priceMultiplier;
    
    if (isCustom && customDims) {
      const sqft = customDims.widthFt * customDims.lengthFt;
      unitPrice = sqft * product.pricePerSqFt;
    }

    if (product.discountPercentage && product.discountPercentage > 0) {
      unitPrice = unitPrice * (1 - product.discountPercentage / 100);
    }

    const cartItemId = `${product.id}-${size.id}-${isCustom ? `${customDims?.widthFt}x${customDims?.lengthFt}` : 'std'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === cartItemId);
      if (existing) {
        return prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: cartItemId,
          productId: product.id,
          product,
          selectedSize: size,
          isCustomSize: isCustom,
          customWidthFt: customDims?.widthFt,
          customLengthFt: customDims?.lengthFt,
          calculatedSqFt: customDims ? customDims.widthFt * customDims.lengthFt : size.areaSqFt,
          quantity,
          unitPrice
        }
      ];
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const cartTotalAED = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        alert('You can compare a maximum of 4 carpets side-by-side.');
        return prev;
      }
      return [...prev, product];
    });
  };

  const isInCompare = (productId: string) => compareList.some((p) => p.id === productId);
  const clearCompare = () => setCompareList([]);

  const resetFilters = () => setFilterState(DEFAULT_FILTERS);

  const getLocalizedProduct = (p: Product): Product => {
    if (language === 'ar') {
      return {
        ...p,
        name: p.nameAr || translateProductName(p, 'ar'),
        description: p.descriptionAr || translateProductDescription(p, 'ar'),
        shortDescription: translateProductDescription({ description: p.shortDescription || p.description, descriptionAr: p.descriptionAr }, 'ar')
      };
    }
    return p;
  };

  // Filter logic
  const filteredProducts = products.filter((p) => {
    // Search query
    if (filterState.searchQuery.trim()) {
      const q = filterState.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q) || (p.nameAr && p.nameAr.toLowerCase().includes(q));
      const matchSku = p.sku.toLowerCase().includes(q) || p.barcode.includes(q);
      const matchCat = p.category.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q);
      const matchMat = p.specifications.material.toLowerCase().includes(q) || p.specifications.origin.toLowerCase().includes(q);
      if (!matchName && !matchSku && !matchCat && !matchMat) return false;
    }

    // Category
    if (filterState.category !== 'All' && p.category !== filterState.category) return false;
    
    // Subcategory (Smart Flexible Keyword Match)
    if (filterState.subcategory !== 'All') {
      const targetSub = filterState.subcategory.toLowerCase();
      const pSub = p.subcategory.toLowerCase();
      const pName = p.name.toLowerCase();
      const pNameAr = (p.nameAr || '').toLowerCase();
      const pDesc = p.description.toLowerCase();
      const pMat = p.specifications.material.toLowerCase();
      const pOrig = p.specifications.origin.toLowerCase();
      const pPattern = (p.specifications.pattern || '').toLowerCase();
      const pTags = (p.tags || []).map(t => t.toLowerCase());

      let match = pSub.includes(targetSub) || targetSub.includes(pSub);

      if (!match) {
        const keywords = targetSub.replace(/[^a-z0-9\s]/g, '').split(/\s+/).filter(k => k.length > 2);
        match = keywords.some(kw =>
          pSub.includes(kw) ||
          pName.includes(kw) ||
          pNameAr.includes(kw) ||
          pDesc.includes(kw) ||
          pMat.includes(kw) ||
          pOrig.includes(kw) ||
          pPattern.includes(kw) ||
          pTags.some(t => t.includes(kw))
        );
      }

      if (!match) return false;
    }

    // Material
    if (filterState.material !== 'All' && !p.specifications.material.toLowerCase().includes(filterState.material.toLowerCase())) return false;

    // Origin
    if (filterState.origin !== 'All' && !p.specifications.origin.toLowerCase().includes(filterState.origin.toLowerCase())) return false;

    // Weaving
    if (filterState.weavingMethod !== 'All' && p.specifications.weavingMethod !== filterState.weavingMethod) return false;

    // Price range
    if (p.basePrice < filterState.minPrice || p.basePrice > filterState.maxPrice) return false;

    // Color
    if (filterState.selectedColor !== 'All' && !p.specifications.primaryColor.toLowerCase().includes(filterState.selectedColor.toLowerCase())) return false;

    // In stock
    if (filterState.inStockOnly && p.status === 'Out of Stock') return false;

    return true;
  }).sort((a, b) => {
    if (filterState.sortBy === 'newest') return a.isNewArrival ? -1 : 1;
    if (filterState.sortBy === 'price-asc') return a.basePrice - b.basePrice;
    if (filterState.sortBy === 'price-desc') return b.basePrice - a.basePrice;
    if (filterState.sortBy === 'rating') return b.rating - a.rating;
    return 0; // recommended
  }).map(getLocalizedProduct);

  const openRoomVisualizer = (p: Product) => {
    setVisualizerProduct(p);
    setIsRoomVisualizerOpen(true);
  };

  const whatsappMessageBuilder = (product: Product, sizeLabel?: string) => {
    const text = `Hello Art Wool Carpet! I am interested in ordering/inquiring about:\n📌 *${product.name}*\n🏷️ SKU: ${product.sku}\n📐 Size: ${sizeLabel || 'Standard Size'}\n💰 Price: ${formatPrice(product.basePrice)}\n🔗 Link: ${window.location.origin}`;
    return `https://wa.me/971501123456?text=${encodeURIComponent(text)}`;
  };

  const submitNewOrder = (orderData: Partial<Order>): Order => {
    const newOrd: Order = {
      id: `ord-${Date.now().toString().slice(-4)}`,
      orderNumber: `AWC-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: orderData.customerName || 'Valued Customer',
      customerEmail: orderData.customerEmail || 'customer@artwool.ae',
      customerPhone: orderData.customerPhone || '+971 50 000 0000',
      items: cart,
      shippingAddress: orderData.shippingAddress || {
        id: 'addr-temp',
        title: 'Home',
        fullName: orderData.customerName || 'Valued Customer',
        mobile: orderData.customerPhone || '+971 50 000 0000',
        addressLine: 'Sheikh Zayed Road Villa 10',
        city: 'Dubai',
        area: 'Downtown Dubai',
        country: 'United Arab Emirates'
      },
      deliveryMethod: orderData.deliveryMethod || 'Standard',
      paymentMethod: orderData.paymentMethod || 'Credit Card',
      paymentStatus: 'Paid',
      orderStatus: 'Order Received',
      trackingNumber: `TRK-AWC-${Math.floor(100000 + Math.random() * 900000)}`,
      subtotalAED: cartTotalAED,
      discountAED: 0,
      shippingFeeAED: 50,
      taxAED: cartTotalAED * 0.05,
      totalAED: cartTotalAED + 50 + (cartTotalAED * 0.05),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      notes: orderData.notes
    };

    setOrdersList((prev) => [newOrd, ...prev]);
    clearCart();
    return newOrd;
  };

  const submitCustomQuoteRequest = (quoteData: Partial<CustomCarpetRequest>): CustomCarpetRequest => {
    const req: CustomCarpetRequest = {
      id: `req-${Date.now().toString().slice(-4)}`,
      requestNumber: `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: quoteData.customerName || 'Architect / Client',
      email: quoteData.email || 'client@artwool.ae',
      phone: quoteData.phone || '+971 50 123 4567',
      projectType: quoteData.projectType || 'Villa',
      lengthFt: quoteData.lengthFt || 10,
      widthFt: quoteData.widthFt || 8,
      totalSqFt: (quoteData.lengthFt || 10) * (quoteData.widthFt || 8),
      shape: quoteData.shape || 'Rectangular',
      materialPreference: quoteData.materialPreference || '100% Ghazni Wool',
      colorPalette: quoteData.colorPalette || 'Gold & Cream',
      designStyle: quoteData.designStyle || 'Modern Arabesque',
      status: 'Pending Review',
      notes: quoteData.notes,
      createdAt: new Date().toISOString()
    };

    return req;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        language,
        setLanguage,
        currency,
        setCurrency,
        formatPrice,
        getLocalizedProduct,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotalAED,
        cartCount,
        wishlist,
        toggleWishlist,
        isInWishlist,
        compareList,
        toggleCompare,
        isInCompare,
        clearCompare,
        filterState,
        setFilterState,
        resetFilters,
        filteredProducts,
        selectedProductModal,
        setSelectedProductModal: setSelectedProductModalWithRecord,
        selectedProductDetail,
        setSelectedProductDetail: setSelectedProductDetailWithRecord,
        isCartOpen,
        setIsCartOpen,
        isRoomVisualizerOpen,
        setIsRoomVisualizerOpen,
        visualizerProduct,
        openRoomVisualizer,
        isCustomQuoteModalOpen,
        setIsCustomQuoteModalOpen,
        isCompareModalOpen,
        setIsCompareModalOpen,
        isWholesaleModalOpen,
        setIsWholesaleModalOpen,
        isTrackingModalOpen,
        setIsTrackingModalOpen,
        isMySqlModalOpen,
        setIsMySqlModalOpen,
        activeView,
        setActiveView,
        activePageView,
        setActivePageView,
        whatsappMessageBuilder,
        submitNewOrder,
        submitCustomQuoteRequest,
        ordersList,
        quickViewProduct,
        setQuickViewProduct: setQuickViewProductWithRecord,
        isCareGuideModalOpen,
        setIsCareGuideModalOpen,
        recentlyViewedProducts,
        recordRecentlyViewed,
        isLoadingProducts,
        setIsLoadingProducts
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
