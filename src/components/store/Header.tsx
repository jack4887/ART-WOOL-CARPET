import React, { useState } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  Phone,
  Globe,
  DollarSign,
  Layers,
  Sparkles,
  Grid,
  FileText,
  Building2,
  ChevronDown,
  Home,
  Info,
  PhoneCall,
  HelpCircle
} from 'lucide-react';
import { ArtWoolLogo } from './ArtWoolLogo';
import { useStore } from '../../context/StoreContext';
import { useAdmin } from '../../context/AdminContext';
import { useTranslation } from '../../hooks/useTranslation';
import { WishlistModal } from './WishlistModal';
import { DocumentationBookModal } from './DocumentationBookModal';

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlist,
    compareList,
    filterState,
    setFilterState,
    resetFilters,
    setIsCartOpen,
    setIsCustomQuoteModalOpen,
    setIsCompareModalOpen,
    setIsWholesaleModalOpen,
    setIsTrackingModalOpen,
    activeView,
    setActiveView,
    activePageView,
    setActivePageView,
    filteredProducts,
    setSelectedProductDetail
  } = useStore();

  const { t, language, setLanguage, translateCategory, translateSubcategory, translateProductName } = useTranslation();

  const adminCtx = useAdmin();
  const siteSettings = adminCtx?.siteSettings;

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuHover, setMegaMenuHover] = useState<string | null>(null);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);

  const handleGoHome = () => {
    setActiveView('storefront');
    setActivePageView('home');
    setSelectedProductDetail(null);
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoriesList = [
    { name: 'Persian Carpets', icon: '🏛️', sub: ['Tabriz Silk', 'Isfahan Wool', 'Kashan Masterpiece', 'Antique Vintage'] },
    { name: 'Turkish Carpets', icon: '🕌', sub: ['Anatolian Rugs', 'Gaziantep Machine-Made', 'Oushak Tribal', 'Kilim Flatweave'] },
    { name: 'Wool Carpets', icon: '🐑', sub: ['New Zealand Fleece', 'Ghazni Hand-Spun', 'Plush Tufted', 'Organic Un-dyed'] },
    { name: 'Modern Carpets', icon: '✨', sub: ['Abstract Waves', 'Viscose Metallic', 'Geometric Lines', 'Minimalist Tone'] },
    { name: 'Prayer Carpets', icon: '🌙', sub: ['Orthopedic Velvet', 'Single Mihrab', 'Mosque Continuous Roll', 'Majlis Set'] },
    { name: 'Office Carpets', icon: '🏢', sub: ['Executive Tiles', 'Commercial Loops', 'WeatherShield Outdoor', 'Patio Deck'] },
    { name: 'Kids Carpets', icon: '🎈', sub: ['Washable Nursery', 'Safari Adventure', 'Hypoallergenic Soft'] }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm font-sans transition-all">
      {/* 1. TOP ANNOUNCEMENT & SYSTEM BAR */}
      <div className="bg-amber-50/90 text-stone-800 text-[11px] sm:text-xs py-1 px-2 sm:px-3 border-b border-amber-200/80 max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
          
          {/* Left: Hotline & WhatsApp */}
          <div className="flex items-center space-x-2 sm:space-x-4 rtl:space-x-reverse min-w-0">
            <a href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`} className="flex items-center gap-1 text-stone-900 hover:text-amber-800 font-bold transition-colors whitespace-nowrap text-[10px] sm:text-xs shrink-0">
              <Phone className="w-3 h-3 text-amber-700 shrink-0" />
              <span>{siteSettings?.hotlinePhone || '055 407 8652'}</span>
            </a>
            <span className="hidden md:inline text-stone-300">|</span>
            <span className="hidden md:inline text-stone-700 font-medium truncate max-w-xl">
              {t('announcementText')}
            </span>
          </div>

          {/* Right: Currency, Language Switcher, App Mode */}
          <div className="flex items-center space-x-1 sm:space-x-2.5 rtl:space-x-reverse text-[10px] sm:text-xs shrink-0 max-w-full overflow-hidden">
            
            {/* Currency Indicator (AED Only) */}
            <div className="flex items-center gap-0.5 bg-white px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded border border-stone-200 shadow-2xs font-bold text-amber-900 text-[10px] sm:text-[11px] shrink-0">
              <DollarSign className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-700 shrink-0" />
              <span className="hidden xs:inline">{t('aedOnly')}</span>
              <span className="xs:hidden">AED</span>
            </div>

            {/* Dedicated En/Ar Language Switcher */}
            <div className="flex items-center bg-white p-0.5 rounded border border-stone-200 shadow-2xs shrink-0">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-extrabold transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-amber-800 text-white shadow-2xs'
                    : 'text-stone-700 hover:text-stone-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-extrabold transition-all cursor-pointer ${
                  language === 'ar'
                    ? 'bg-amber-800 text-white shadow-2xs'
                    : 'text-stone-700 hover:text-stone-900'
                }`}
              >
                عربي
              </button>
            </div>

            {/* App View Mode Toggle (Storefront vs Admin ERP) */}
            <button
              onClick={() => {
                if (activeView === 'admin') {
                  setActiveView('storefront');
                } else if (adminCtx?.isAdminAuthenticated) {
                  setActiveView('admin');
                } else {
                  adminCtx?.setIsAdminLoginModalOpen(true);
                }
              }}
              className={`flex items-center gap-1 px-1.5 py-0.5 sm:px-3 sm:py-1 rounded font-bold tracking-wide transition-all text-[10px] sm:text-xs cursor-pointer shrink-0 ${
                activeView === 'admin'
                  ? 'bg-amber-700 text-white shadow-2xs'
                  : 'bg-white text-stone-800 hover:bg-stone-100 border border-stone-300 shadow-2xs'
              }`}
            >
              <Layers className="w-3 h-3 text-amber-700 shrink-0" />
              <span className="whitespace-nowrap hidden sm:inline">{activeView === 'storefront' ? t('adminErpPlatform') : t('viewStorefront')}</span>
              <span className="whitespace-nowrap sm:hidden">{activeView === 'storefront' ? 'Admin' : 'Store'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. MAIN BRAND HEADER & SEARCH BAR */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 py-2 sm:py-3.5 flex items-center justify-between gap-1 sm:gap-4 overflow-hidden">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1 sm:p-2 rounded-lg text-stone-700 hover:bg-stone-100 cursor-pointer shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>

          <a href="#" onClick={(e) => { e.preventDefault(); handleGoHome(); }} className="flex items-center group min-w-0">
            <ArtWoolLogo size="md" showTagline />
          </a>
        </div>

        {/* Search Bar Direct Navigation with Live Results Dropdown */}
        <div className="hidden md:flex flex-1 max-w-lg relative">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setActiveView('storefront');
              setSelectedProductDetail(null);
              setShowSearchDropdown(false);
              const el = document.getElementById('catalog-results') || document.getElementById('all-products');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center w-full bg-stone-100 border border-stone-200 rounded-full px-4 py-2 focus-within:border-amber-600 focus-within:ring-2 focus-within:ring-amber-500/20 transition-all"
          >
            <Search className="w-4 h-4 text-stone-400 me-2" />
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              value={filterState.searchQuery}
              onChange={(e) => {
                const val = e.target.value;
                setFilterState((prev) => ({ ...prev, searchQuery: val }));
                setShowSearchDropdown(val.trim().length > 0);
              }}
              onFocus={() => {
                if (filterState.searchQuery.trim().length > 0) setShowSearchDropdown(true);
              }}
              className="w-full bg-transparent text-sm text-stone-800 placeholder-stone-400 outline-none"
            />
            {filterState.searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setFilterState((prev) => ({ ...prev, searchQuery: '' }));
                  setShowSearchDropdown(false);
                }}
                className="text-stone-400 hover:text-stone-600 cursor-pointer me-2"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              className="bg-amber-800 hover:bg-amber-700 text-white px-3 py-1 rounded-full text-xs font-bold transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'بحث' : 'Search'}
            </button>
          </form>

          {/* LIVE SEARCH DROPDOWN POPUP */}
          {showSearchDropdown && filterState.searchQuery.trim().length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-stone-200 z-50 overflow-hidden max-h-96 overflow-y-auto">
              <div className="p-3 bg-stone-50 border-b border-stone-200 flex justify-between items-center text-xs text-stone-500 font-semibold">
                <span>{`${t('searchResultsFor')} (${filteredProducts.length})`}</span>
                <button
                  onClick={() => setShowSearchDropdown(false)}
                  className="text-stone-400 hover:text-stone-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {filteredProducts.length === 0 ? (
                <div className="p-6 text-center text-xs text-stone-500">
                  {t('noCarpetsFound')}
                </div>
              ) : (
                <div className="divide-y divide-stone-100">
                  {filteredProducts.slice(0, 5).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setActiveView('storefront');
                        setSelectedProductDetail(p);
                        setShowSearchDropdown(false);
                        window.scrollTo({ top: 300, behavior: 'smooth' });
                      }}
                      className="p-3 flex items-center gap-3 hover:bg-amber-50/60 transition-colors cursor-pointer group"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="w-12 h-12 object-cover rounded-lg border border-stone-200 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h5 className="text-xs font-bold text-stone-900 group-hover:text-amber-800 truncate">
                          {translateProductName(p)}
                        </h5>
                        <div className="flex items-center gap-2 text-[10px] text-stone-500 font-medium">
                          <span>SKU: {p.sku}</span>
                          <span>•</span>
                          <span>{translateCategory(p.category)}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-bold text-amber-900">
                          {t('aedSymbol')}{p.basePrice.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                  {filteredProducts.length > 5 && (
                    <button
                      onClick={() => {
                        setActiveView('storefront');
                        setSelectedProductDetail(null);
                        setShowSearchDropdown(false);
                        const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full py-2.5 bg-amber-100/80 hover:bg-amber-200 text-amber-900 font-bold text-xs text-center transition-colors block"
                    >
                      {`${t('viewAllResults')} (${filteredProducts.length}) →`}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Icons: Custom RFQ, Compare, Wishlist, Cart */}
        <div className="flex items-center space-x-1 sm:space-x-3 rtl:space-x-reverse shrink-0">
          
          {/* Custom Quote Request Button */}
          <button
            onClick={() => setIsCustomQuoteModalOpen(true)}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 text-amber-900 border border-amber-300 text-xs font-semibold hover:bg-amber-100 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>{t('customQuote')}</span>
          </button>

          {/* B2B Wholesale Button */}
          <button
            onClick={() => setIsWholesaleModalOpen(true)}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-stone-700 border border-stone-200 text-xs font-semibold hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5 text-stone-600" />
            <span>{t('wholesaleB2b')}</span>
          </button>

          {/* Track Order - Hidden on small screens, in drawer */}
          <button
            onClick={() => setIsTrackingModalOpen(true)}
            className="hidden sm:flex p-2 rounded-full text-stone-600 hover:bg-stone-100 transition-colors relative cursor-pointer"
            title={t('trackOrder')}
          >
            <FileText className="w-5 h-5" />
          </button>

          {/* Comparison Dock - Hidden on small screens, in drawer */}
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="hidden sm:flex p-2 rounded-full text-stone-600 hover:bg-stone-100 transition-colors relative cursor-pointer"
            title={t('compareCarpets')}
          >
            <Grid className="w-5 h-5" />
            {compareList.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {compareList.length}
              </span>
            )}
          </button>

          {/* Wishlist */}
          <button
            onClick={() => setIsWishlistOpen(true)}
            className="p-1.5 sm:p-2 rounded-full text-stone-600 hover:bg-stone-100 transition-colors relative cursor-pointer"
            title={t('viewSavedWishlist')}
          >
            <Heart className="w-5 h-5 text-stone-700" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-1.5 sm:gap-2 bg-stone-900 text-white px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full hover:bg-amber-800 transition-colors shadow-sm cursor-pointer"
            title={t('viewCart')}
          >
            <ShoppingBag className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* MOBILE INLINE SEARCH BAR */}
      <div className="block md:hidden px-3 pb-2.5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setActiveView('storefront');
            setSelectedProductDetail(null);
            setShowSearchDropdown(false);
            const el = document.getElementById('catalog-results') || document.getElementById('all-products');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex items-center w-full bg-stone-100 border border-stone-200 rounded-full px-3.5 py-1.5 focus-within:border-amber-600 transition-all"
        >
          <Search className="w-4 h-4 text-stone-400 me-2" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={filterState.searchQuery}
            onChange={(e) => {
              const val = e.target.value;
              setFilterState((prev) => ({ ...prev, searchQuery: val }));
              setShowSearchDropdown(val.trim().length > 0);
            }}
            className="w-full bg-transparent text-xs text-stone-800 placeholder-stone-400 outline-none"
          />
          {filterState.searchQuery ? (
            <button
              type="button"
              onClick={() => {
                setFilterState((prev) => ({ ...prev, searchQuery: '' }));
                setShowSearchDropdown(false);
              }}
              className="text-stone-400 hover:text-stone-600 me-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          ) : null}
          <button
            type="submit"
            className="bg-amber-800 text-white px-2.5 py-0.5 rounded-full text-[11px] font-bold shrink-0"
          >
            {language === 'ar' ? 'بحث' : 'Search'}
          </button>
        </form>
      </div>

      {/* 3. MEGA MENU NAVIGATION BAR */}
      <nav className="border-t border-stone-200 bg-stone-50/80 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <ul className="flex items-center space-x-6 rtl:space-x-reverse text-xs font-semibold text-stone-700 py-3">
            
            {/* HOME NAVIGATION LINK */}
            <li>
              <button
                onClick={handleGoHome}
                className="flex items-center gap-1.5 text-stone-900 hover:text-amber-800 font-extrabold text-xs tracking-wide bg-amber-100/70 hover:bg-amber-200/80 px-3 py-1.5 rounded-lg border border-amber-300 transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5 text-amber-800" />
                <span>{t('home')}</span>
              </button>
            </li>

            {/* All Carpets Dropdown */}
            <li
              className="relative group cursor-pointer"
              onMouseEnter={() => setMegaMenuHover('all')}
              onMouseLeave={() => setMegaMenuHover(null)}
            >
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setSelectedProductDetail(null);
                  setFilterState((prev) => ({ ...prev, category: 'All', subcategory: 'All', searchQuery: '' }));
                  const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center gap-1.5 text-stone-900 hover:text-amber-700 font-bold"
              >
                <span>{t('allCarpets')}</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
              </button>

              {/* Mega Menu Overlay */}
              {megaMenuHover === 'all' && (
                <div className="absolute top-full left-0 rtl:right-0 rtl:left-auto w-[800px] bg-white rounded-2xl shadow-2xl border border-stone-200 p-6 grid grid-cols-3 gap-6 z-50">
                  {categoriesList.slice(0, 6).map((cat, idx) => (
                    <div key={idx} className="space-y-2">
                      <h4
                        onClick={() => {
                          setActiveView('storefront');
                          setSelectedProductDetail(null);
                          setFilterState((prev) => ({ ...prev, category: cat.name, subcategory: 'All', searchQuery: '' }));
                          setMegaMenuHover(null);
                          setTimeout(() => {
                            const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                          }, 100);
                        }}
                        className="font-serif font-bold text-stone-900 text-sm flex items-center gap-2 hover:text-amber-700 cursor-pointer"
                      >
                        <span>{cat.icon}</span>
                        <span>{translateCategory(cat.name)}</span>
                      </h4>
                      <ul className="space-y-1 text-stone-500 text-xs">
                        {cat.sub.map((subItem, subIdx) => (
                          <li
                            key={subIdx}
                            onClick={() => {
                              setActiveView('storefront');
                              setSelectedProductDetail(null);
                              setFilterState((prev) => ({ ...prev, category: cat.name, subcategory: subItem, searchQuery: '' }));
                              setMegaMenuHover(null);
                              setTimeout(() => {
                                const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                              }, 100);
                            }}
                            className="hover:text-amber-600 hover:translate-x-1 rtl:hover:-translate-x-1 transition-all cursor-pointer font-medium"
                          >
                            • {translateSubcategory(subItem)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>

            {/* Static pages direct links */}
            <li>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('about-us');
                  setSelectedProductDetail(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`transition-colors flex items-center gap-1 font-semibold cursor-pointer ${
                  activePageView === 'about-us' ? 'text-amber-800 font-extrabold' : 'text-stone-700 hover:text-amber-700'
                }`}
              >
                <Info className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('aboutUs')}</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('contact-us');
                  setSelectedProductDetail(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`transition-colors flex items-center gap-1 font-semibold cursor-pointer ${
                  activePageView === 'contact-us' ? 'text-amber-800 font-extrabold' : 'text-stone-700 hover:text-amber-700'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('contactUs')}</span>
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('help-faq');
                  setSelectedProductDetail(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`transition-colors flex items-center gap-1 font-semibold cursor-pointer ${
                  activePageView === 'help-faq' ? 'text-amber-800 font-extrabold' : 'text-stone-700 hover:text-amber-700'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
                <span>{t('helpFaq')}</span>
              </button>
            </li>
          </ul>

          <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 bg-amber-100/60 px-3 py-1 rounded-md border border-amber-300">
            <span>{language === 'ar' ? '🔥 خصم الشتاء يصل إلى 25%' : '🔥 Flash Sale up to 25% Off'}</span>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU SLIDE-OVER DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Mask */}
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Container */}
          <div className="relative w-[85%] max-w-xs bg-white h-full shadow-2xl z-10 flex flex-col p-4 sm:p-5 overflow-y-auto space-y-4 border-e border-stone-200">
            
            {/* Header Title */}
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 text-white font-serif font-bold text-sm flex items-center justify-center">
                  AW
                </div>
                <div>
                  <span className="font-serif font-bold text-stone-900 text-sm block">ART WOOL CARPET</span>
                  <span className="text-[9px] text-amber-700 font-bold tracking-wider uppercase block">Navigation Menu</span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-lg bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Search Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setActiveView('storefront');
                setSelectedProductDetail(null);
                setMobileMenuOpen(false);
                const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center bg-stone-100 rounded-xl px-3 py-2 border border-stone-200 focus-within:border-amber-600"
            >
              <Search className="w-4 h-4 text-stone-400 me-2" />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={filterState.searchQuery}
                onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full bg-transparent text-xs outline-none text-stone-800"
              />
              <button type="submit" className="text-amber-800 font-bold text-xs ms-1">
                Go
              </button>
            </form>

            {/* Quick Action Tools Bar */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => {
                  setIsTrackingModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl text-stone-800 font-bold flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-amber-700" />
                <span className="truncate">{t('trackOrder')}</span>
              </button>

              <button
                onClick={() => {
                  setIsCompareModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 bg-stone-50 hover:bg-stone-100 border border-stone-200 rounded-xl text-stone-800 font-bold flex items-center gap-2 cursor-pointer"
              >
                <Grid className="w-4 h-4 text-amber-700" />
                <span className="truncate">{t('compareCarpets')}</span>
              </button>

              <button
                onClick={() => {
                  setIsCustomQuoteModalOpen(true);
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-xl text-amber-900 font-bold flex items-center gap-2 col-span-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{t('customQuote')}</span>
              </button>
            </div>

            {/* Main Links */}
            <div className="flex flex-col gap-1 border-t border-stone-100 pt-3">
              <button
                onClick={() => {
                  handleGoHome();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 py-2 px-3 bg-amber-100 text-amber-900 rounded-xl font-bold text-xs"
              >
                <Home className="w-4 h-4 text-amber-800" /> {t('home')}
              </button>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('about-us');
                  setSelectedProductDetail(null);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 py-1.5 px-3 text-stone-800 font-semibold text-xs hover:text-amber-700 cursor-pointer"
              >
                <Info className="w-4 h-4 text-stone-500" /> {t('aboutUs')}
              </button>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('contact-us');
                  setSelectedProductDetail(null);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 py-1.5 px-3 text-stone-800 font-semibold text-xs hover:text-amber-700 cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-stone-500" /> {t('contactUs')}
              </button>
              <button
                onClick={() => {
                  setActiveView('storefront');
                  setActivePageView('help-faq');
                  setSelectedProductDetail(null);
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex items-center gap-2 py-1.5 px-3 text-stone-800 font-semibold text-xs hover:text-amber-700 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-stone-500" /> {t('helpFaq')}
              </button>
            </div>

            {/* Carpet Categories */}
            <div className="space-y-1 border-t border-stone-100 pt-3">
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 px-1">{t('categories')}</p>
              {['All', 'Persian Carpets', 'Turkish Carpets', 'Wool Carpets', 'Modern Carpets', 'Prayer Carpets', 'Office Carpets', 'Kids Carpets', 'Outdoor Carpets'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveView('storefront');
                    setActivePageView('home');
                    setSelectedProductDetail(null);
                    setFilterState((prev) => ({ ...prev, category: cat, subcategory: 'All' }));
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-start px-2 py-1.5 text-xs font-semibold text-stone-700 hover:text-amber-800 hover:bg-stone-50 rounded-lg cursor-pointer"
                >
                  • {translateCategory(cat)}
                </button>
              ))}
            </div>

            {/* Hotline Call Button */}
            <div className="pt-3 border-t border-stone-100">
              <a
                href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`}
                className="w-full py-2.5 bg-amber-700 hover:bg-amber-600 text-white rounded-xl text-xs font-bold text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4" />
                <span>Call Hotline: {siteSettings?.hotlinePhone || '055 407 8652'}</span>
              </a>
            </div>

          </div>
        </div>
      )}

      {/* WISHLIST MODAL */}
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />

      {/* DOCUMENTATION SYSTEM BOOK MODAL */}
      <DocumentationBookModal isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
    </header>
  );
};
