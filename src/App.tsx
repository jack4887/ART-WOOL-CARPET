import React, { useState } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { Header } from './components/store/Header';
import { HeroSlider } from './components/store/HeroSlider';
import { ProductCard } from './components/store/ProductCard';
import { ProductSkeletonLoader } from './components/store/ProductSkeletonLoader';
import { RoomVisualizerModal } from './components/store/RoomVisualizerModal';
import { CustomCarpetModal } from './components/store/CustomCarpetModal';
import { CartDrawer } from './components/store/CartDrawer';
import { CheckoutModal } from './components/store/CheckoutModal';
import { ComparisonModal } from './components/store/ComparisonModal';
import { WholesalePortalModal } from './components/store/WholesalePortalModal';
import { OrderTrackingModal } from './components/store/OrderTrackingModal';
import { FrontPageFeaturedPanels } from './components/store/FrontPageFeaturedPanels';
import { CarpetDetailPage } from './components/store/CarpetDetailPage';
import { OnPageCheckout } from './components/store/OnPageCheckout';
import { MySqlExportModal } from './components/admin/MySqlExportModal';
import { RecentlyViewedSection } from './components/store/RecentlyViewedSection';
import { CareGuideModal } from './components/store/CareGuideModal';
import { AboutUsPage } from './components/store/AboutUsPage';
import { ContactUsPage } from './components/store/ContactUsPage';
import { HelpFaqPage } from './components/store/HelpFaqPage';
import { Footer } from './components/store/Footer';

// Admin Components
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ProductManager } from './components/admin/ProductManager';
import { InventoryManager } from './components/admin/InventoryManager';
import { OrderManager } from './components/admin/OrderManager';
import { QuotationManager } from './components/admin/QuotationManager';
import { CustomerManager } from './components/admin/CustomerManager';
import { AuditLogsView } from './components/admin/AuditLogsView';
import { ReceiptsManager } from './components/admin/ReceiptsManager';
import { WebsiteCmsManager } from './components/admin/WebsiteCmsManager';
import { TaxonomyManager } from './components/admin/TaxonomyManager';
import { PaymentGatewayManager } from './components/admin/PaymentGatewayManager';
import { AdminLoginModal } from './components/admin/AdminLoginModal';

import {
  CreditCard,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  ShoppingBag,
  Maximize2,
  X,
  Star,
  Ruler,
  Check,
  MessageCircle,
  LayoutDashboard,
  Package,
  Warehouse,
  FileText,
  Users,
  ShieldCheck,
  Database,
  Receipt,
  Globe,
  LogOut,
  Lock,
  Tag,
  Award,
  Layers
} from 'lucide-react';

const MainAppContent: React.FC = () => {
  const {
    activeView,
    setActiveView,
    activePageView,
    setActivePageView,
    filterState,
    setFilterState,
    resetFilters,
    filteredProducts,
    selectedProductModal,
    setSelectedProductModal,
    selectedProductDetail,
    setSelectedProductDetail,
    openRoomVisualizer,
    addToCart,
    formatPrice,
    whatsappMessageBuilder,
    setIsCustomQuoteModalOpen,
    isCareGuideModalOpen,
    setIsCareGuideModalOpen,
    isLoadingProducts
  } = useStore();

  const {
    activeAdminTab,
    setActiveAdminTab,
    adminRole,
    setAdminRole,
    isAdminAuthenticated,
    setIsAdminLoginModalOpen,
    logoutAdmin
  } = useAdmin();

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProductSize, setSelectedProductSize] = useState(0);
  const [isCatalogPageActive, setIsCatalogPageActive] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Check if user is currently searching or applying filters
  const isSearchOrCatalogActive =
    isCatalogPageActive ||
    filterState.searchQuery.trim() !== '' ||
    filterState.category !== 'All' ||
    filterState.subcategory !== 'All' ||
    filterState.selectedSize !== 'All' ||
    filterState.selectedColor !== 'All' ||
    filterState.weavingMethod !== 'All' ||
    filterState.material !== 'All' ||
    filterState.origin !== 'All' ||
    filterState.inStockOnly;

  const handleReturnHome = () => {
    resetFilters();
    setIsCatalogPageActive(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans antialiased selection:bg-amber-200 selection:text-amber-900 overflow-x-hidden max-w-full w-full">
      
      {/* STOREFRONT VIEW */}
      {activeView === 'storefront' ? (
        <div className="flex flex-col min-h-screen">
          <Header />
          {isCheckoutOpen ? (
            <OnPageCheckout onBackToStore={() => setIsCheckoutOpen(false)} />
          ) : selectedProductDetail ? (
            <CarpetDetailPage
              product={selectedProductDetail}
              onBack={() => setSelectedProductDetail(null)}
            />
          ) : activePageView === 'about-us' ? (
            <AboutUsPage />
          ) : activePageView === 'contact-us' ? (
            <ContactUsPage />
          ) : activePageView === 'help-faq' ? (
            <HelpFaqPage />
          ) : !isSearchOrCatalogActive ? (
            /* 1. CLEAN E-COMMERCE MAIN HOME LANDING PAGE (NO FILTER SIDEBAR CLUTTER) */
            <>
              <HeroSlider />

              <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full space-y-12">
                {/* FRONT PAGE FEATURED PANELS: BEST SELLERS, NEW ARRIVALS, STYLES, RUG AREA GUIDES & COLOR SWATCHES */}
                <FrontPageFeaturedPanels />

                {/* RECENTLY VIEWED CAROUSEL SECTION */}
                <RecentlyViewedSection />

                {/* BOTTOM EXPLORE CATALOG CTA BANNER */}
                <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-950 text-white rounded-3xl p-8 sm:p-10 text-center space-y-4 shadow-xl border border-amber-800/30">
                  <Sparkles className="w-10 h-10 text-amber-400 mx-auto" />
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold">Explore Our Full 500+ Hand-Crafted Collection</h3>
                  <p className="text-stone-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                    Filter by exact room dimensions, Persian & Turkish origins, custom weaving techniques, or curated color palettes on our dedicated search & filter page.
                  </p>
                  <button
                    onClick={() => setIsCatalogPageActive(true)}
                    className="px-8 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-lg hover:shadow-xl transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                    <span>Open Full Catalog Search & Filters Page</span>
                  </button>
                </div>
              </main>
            </>
          ) : (
            /* 2. DEDICATED SEARCH & CATALOG RESULTS PAGE (WITH LEFT NAVIGATION FILTERS & SORT OPTIONS) */
            <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full space-y-6">
              
              {/* TOP SEARCH & CATALOG HEADER BANNER */}
              <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-wrap justify-between items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 border border-amber-600/40 px-3 py-1 rounded-full">
                      Dedicated Search & Catalog Results
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                    {filterState.searchQuery.trim() !== ''
                      ? `Search Results for "${filterState.searchQuery}"`
                      : filterState.category !== 'All'
                      ? `Collection: ${filterState.category}`
                      : filterState.selectedSize !== 'All'
                      ? `Filter: ${filterState.selectedSize} Rugs`
                      : filterState.selectedColor !== 'All'
                      ? `Color Palette: ${filterState.selectedColor}`
                      : 'Complete Luxury Carpet Catalog'}
                  </h2>
                  <p className="text-xs text-stone-300">
                    Showing <strong className="text-amber-400 font-mono text-sm">{filteredProducts.length}</strong> matching hand-knotted masterwork carpets
                  </p>
                </div>

                <button
                  onClick={handleReturnHome}
                  className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-2xl border border-white/20 flex items-center gap-2 shadow-sm transition-all cursor-pointer backdrop-blur-md"
                >
                  <RotateCcw className="w-4 h-4 text-amber-400" />
                  <span>Clear Search & Back to Home Page</span>
                </button>
              </div>

              {/* SEARCH & CATALOG LAYOUT: LEFT SIDE NAVIGATION FILTERS + RIGHT PRODUCT GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* LEFT NAVIGATION FILTER SIDEBAR (Desktop sticky sidebar) */}
                <aside className="hidden lg:block lg:col-span-1 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6 sticky top-24 max-h-[85vh] overflow-y-auto">
                    
                    <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                      <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-sm">
                        <SlidersHorizontal className="w-4 h-4 text-amber-700" />
                        <span>Catalog Navigation & Filters</span>
                      </div>
                      <button
                        onClick={resetFilters}
                        className="text-[11px] text-amber-800 font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" /> Reset
                      </button>
                    </div>

                    {/* Quick Search Box */}
                    <div className="space-y-1.5">
                      <label className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Keyword Search</label>
                      <div className="relative">
                        <input
                          type="text"
                          value={filterState.searchQuery}
                          onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
                          placeholder="Search name, SKU, wool..."
                          className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-800 outline-none focus:border-amber-600"
                        />
                        {filterState.searchQuery && (
                          <button
                            onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
                            className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Category Filter */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Carpet Category</p>
                      {['All', 'Persian Carpets', 'Turkish Carpets', 'Vintage Carpets', 'Modern Minimalist', 'Silk Masterpieces', 'Wool Carpets', 'Outdoor Rugs'].map((cat) => (
                        <label key={cat} className="flex items-center gap-2 cursor-pointer text-stone-700 hover:text-amber-800 font-medium">
                          <input
                            type="radio"
                            name="category-nav"
                            checked={filterState.category === cat}
                            onChange={() => setFilterState((prev) => ({ ...prev, category: cat }))}
                            className="accent-amber-600"
                          />
                          <span>{cat}</span>
                        </label>
                      ))}
                    </div>

                    {/* Room Area Size Filter */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Room Area Dimensions</p>
                      <select
                        value={filterState.selectedSize}
                        onChange={(e) => setFilterState((prev) => ({ ...prev, selectedSize: e.target.value }))}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 text-xs font-bold text-stone-800 outline-none cursor-pointer"
                      >
                        <option value="All">All Room Sizes</option>
                        <option value="runner">Runner Hallway</option>
                        <option value="2x3">2×3 Bedside</option>
                        <option value="3x5">3×5 Accent</option>
                        <option value="4x6">4×6 Small Room</option>
                        <option value="5x7">5×7 Living Room</option>
                        <option value="6x9">6×9 Dining Room</option>
                        <option value="8x10">8×10 Large Room</option>
                        <option value="9x12">9×12 Full Enclosure</option>
                        <option value="10x14">10×14 Grand Suite</option>
                      </select>
                    </div>

                    {/* Color Swatch Filter */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Color Palette</p>
                      <select
                        value={filterState.selectedColor}
                        onChange={(e) => setFilterState((prev) => ({ ...prev, selectedColor: e.target.value }))}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 text-xs font-bold text-stone-800 outline-none cursor-pointer"
                      >
                        <option value="All">All Colors</option>
                        <option value="Blue">Royal & Sky Blue</option>
                        <option value="Neutral">Natural & Beige</option>
                        <option value="Green">Emerald & Sage</option>
                        <option value="Brown">Terracotta & Earth</option>
                        <option value="Black">Onyx & Charcoal</option>
                        <option value="Multicolor">Rich Multicolor</option>
                        <option value="Grey">Monochrome Grey</option>
                        <option value="Red">Ruby & Persian Red</option>
                      </select>
                    </div>

                    {/* Weaving Method Filter */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Weaving Craftsmanship</p>
                      {['All', 'Handmade', 'Hand-Knotted', 'Hand-Tufted', 'Machine-Made', 'Flat-Weave'].map((m) => (
                        <label key={m} className="flex items-center gap-2 cursor-pointer text-stone-700 hover:text-amber-800">
                          <input
                            type="radio"
                            name="weaving"
                            checked={filterState.weavingMethod === m}
                            onChange={() => setFilterState((prev) => ({ ...prev, weavingMethod: m }))}
                            className="accent-amber-600"
                          />
                          <span>{m}</span>
                        </label>
                      ))}
                    </div>

                    {/* Material Filter */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Material Composition</p>
                      {['All', 'Wool', 'Silk', 'Viscose', 'Cotton', 'Polypropylene'].map((mat) => (
                        <label key={mat} className="flex items-center gap-2 cursor-pointer text-stone-700 hover:text-amber-800">
                          <input
                            type="radio"
                            name="material"
                            checked={filterState.material === mat}
                            onChange={() => setFilterState((prev) => ({ ...prev, material: mat }))}
                            className="accent-amber-600"
                          />
                          <span>{mat}</span>
                        </label>
                      ))}
                    </div>

                    {/* Price Range Slider */}
                    <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
                      <div className="flex justify-between items-center font-bold text-stone-900">
                        <span>Max Base Price</span>
                        <span className="font-mono text-amber-800">{formatPrice(filterState.maxPrice)}</span>
                      </div>
                      <input
                        type="range"
                        min="500"
                        max="20000"
                        step="500"
                        value={filterState.maxPrice}
                        onChange={(e) => setFilterState((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
                        className="w-full accent-amber-600 cursor-pointer"
                      />
                    </div>

                    {/* In Stock Toggle */}
                    <div className="border-t border-stone-100 pt-4">
                      <label className="flex items-center gap-2 text-xs font-bold text-stone-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filterState.inStockOnly}
                          onChange={(e) => setFilterState((prev) => ({ ...prev, inStockOnly: e.target.checked }))}
                          className="rounded text-amber-600 focus:ring-amber-500 w-4 h-4"
                        />
                        <span>In Stock & Ready Only</span>
                      </label>
                    </div>

                  </div>
                </aside>

                {/* RIGHT PRODUCT RESULTS GRID & SORT TOOLBAR */}
                <section className="lg:col-span-3 space-y-6">
                  
                  {/* MOBILE FILTER TRIGGER BUTTON BAR */}
                  <div className="lg:hidden flex items-center justify-between bg-white p-3.5 rounded-2xl border border-stone-200 shadow-2xs">
                    <button
                      onClick={() => setIsMobileFilterOpen(true)}
                      className="px-4 py-2 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-xs cursor-pointer transition-all"
                    >
                      <SlidersHorizontal className="w-4 h-4 text-amber-300" />
                      <span>Filter Options</span>
                    </button>

                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-stone-500 font-bold hidden sm:inline">Sort:</span>
                      <select
                        value={filterState.sortBy}
                        onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                        className="bg-stone-50 border border-stone-200 rounded-xl px-2.5 py-1.5 font-bold text-stone-800 text-xs outline-none cursor-pointer"
                      >
                        <option value="recommended">Recommended</option>
                        <option value="newest">New Arrivals</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* SORT BY & ACTIVE FILTER CHIPS BAR */}
                  <div className="bg-white p-4 rounded-3xl border border-stone-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
                    <div className="flex items-center gap-2 flex-wrap text-xs">
                      <span className="font-bold text-stone-500">Active Filters:</span>
                      {filterState.searchQuery && (
                        <span className="px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full font-semibold flex items-center gap-1.5">
                          Search: "{filterState.searchQuery}"
                          <button onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))} className="hover:text-amber-700">×</button>
                        </span>
                      )}
                      {filterState.category !== 'All' && (
                        <span className="px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full font-semibold flex items-center gap-1.5">
                          Category: {filterState.category}
                          <button onClick={() => setFilterState((prev) => ({ ...prev, category: 'All' }))} className="hover:text-amber-700">×</button>
                        </span>
                      )}
                      {filterState.selectedSize !== 'All' && (
                        <span className="px-3 py-1 bg-stone-100 text-stone-800 border border-stone-200 rounded-full font-semibold flex items-center gap-1.5">
                          Size: {filterState.selectedSize}
                          <button onClick={() => setFilterState((prev) => ({ ...prev, selectedSize: 'All' }))} className="hover:text-stone-600">×</button>
                        </span>
                      )}
                      {filterState.selectedColor !== 'All' && (
                        <span className="px-3 py-1 bg-stone-100 text-stone-800 border border-stone-200 rounded-full font-semibold flex items-center gap-1.5">
                          Color: {filterState.selectedColor}
                          <button onClick={() => setFilterState((prev) => ({ ...prev, selectedColor: 'All' }))} className="hover:text-stone-600">×</button>
                        </span>
                      )}
                    </div>

                    {/* SORT BY DROPDOWN */}
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-stone-500 font-semibold">Sort Results By:</span>
                      <select
                        value={filterState.sortBy}
                        onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                        className="bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 outline-none font-bold text-stone-800 cursor-pointer"
                      >
                        <option value="recommended">Recommended Masterpieces</option>
                        <option value="newest">New Arrivals</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                      </select>
                    </div>
                  </div>

                  {/* PRODUCTS GRID / SKELETON LOADER */}
                  {isLoadingProducts ? (
                    <ProductSkeletonLoader count={6} />
                  ) : filteredProducts.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-4">
                      <Sparkles className="w-12 h-12 text-stone-300 mx-auto" />
                      <p className="font-serif text-2xl font-bold text-stone-800">No carpets match selected filters</p>
                      <p className="text-xs text-stone-500 max-w-sm mx-auto">
                        Try loosening your search query, increasing your price range, or clearing room size filters.
                      </p>
                      <button
                        onClick={resetFilters}
                        className="px-6 py-2.5 bg-amber-800 hover:bg-amber-700 text-white rounded-xl text-xs font-bold cursor-pointer transition-all"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredProducts.map((p) => (
                        <ProductCard key={p.id} product={p} />
                      ))}
                    </div>
                  )}
                </section>

              </div>
            </main>
          )}

          <Footer />
        </div>
      ) : !isAdminAuthenticated ? (
        /* ADMIN AUTHENTICATION REQUIRED SCREEN */
        <div className="min-h-screen bg-stone-100 flex flex-col justify-center items-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-stone-200 shadow-xl space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-serif font-bold text-2xl shadow-lg border border-amber-500/40">
              AW
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-2xl font-bold text-stone-900">Admin Authentication Required</h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                Please log in with your Art Wool Carpet ERP credentials to access inventory, sales, VAT tax receipts, and website CMS modules.
              </p>
            </div>
            <div className="pt-2 flex flex-col gap-3">
              <button
                onClick={() => setIsAdminLoginModalOpen(true)}
                className="w-full py-3.5 px-6 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Open Admin Login Form</span>
              </button>
              <button
                onClick={() => setActiveView('storefront')}
                className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs rounded-2xl transition-colors cursor-pointer"
              >
                Return to Storefront
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ADMIN ERP BUSINESS PLATFORM VIEW - LIGHT THEME */
        <div className="min-h-screen bg-stone-100 text-stone-900 font-sans flex flex-col">
          
          {/* ADMIN TOP NAVIGATION BAR */}
          <header className="bg-white border-b border-stone-200 px-6 py-3 flex flex-wrap justify-between items-center gap-4 sticky top-0 z-40 shadow-xs">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-serif font-bold text-lg shadow-md border border-amber-500/40">
                  AW
                </div>
                <div>
                  <span className="block font-serif text-lg font-bold text-stone-900 tracking-tight">
                    ART WOOL CARPET ERP
                  </span>
                  <span className="block text-[10px] tracking-widest text-amber-700 font-bold uppercase">
                    Migdigit IT Solution • Business Management
                  </span>
                </div>
              </div>

              {/* Role Switcher */}
              <div className="hidden md:flex items-center gap-2 bg-stone-50 px-3 py-1 rounded-xl border border-stone-200 text-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                <span className="text-stone-500 font-medium">Role:</span>
                <select
                  value={adminRole}
                  onChange={(e) => setAdminRole(e.target.value as any)}
                  className="bg-transparent text-amber-800 font-bold outline-none cursor-pointer"
                >
                  <option value="Super Admin" className="bg-white text-stone-900">Super Admin (Migdigit)</option>
                  <option value="Manager" className="bg-white text-stone-900">General Manager</option>
                  <option value="Warehouse Staff" className="bg-white text-stone-900">Warehouse Staff</option>
                  <option value="Sales Staff" className="bg-white text-stone-900">Sales Staff</option>
                  <option value="Accountant" className="bg-white text-stone-900">Accountant</option>
                </select>
              </div>
            </div>

            {/* View Storefront & Logout Toggles */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setActiveView('storefront')}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Switch to Customer Storefront</span>
              </button>
              <button
                onClick={() => {
                  logoutAdmin();
                  setActiveView('storefront');
                }}
                className="px-3 py-2 bg-stone-100 hover:bg-rose-50 text-stone-700 hover:text-rose-700 border border-stone-300 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1"
                title="Log out from ERP session"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </header>

          {/* ADMIN MAIN CONTENT WITH LIGHT NAVIGATION SIDEBAR */}
          <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
            
            {/* ADMIN SIDEBAR NAV - CLEAN LIGHT BACKGROUND WITHOUT HEAVY BG COLOR */}
            <nav className="lg:col-span-1 space-y-1.5 bg-white p-4 rounded-3xl border border-stone-200 shadow-sm h-fit">
              <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400 px-3 pb-1">ERP Modules</p>
              {[
                { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { id: 'products', label: 'Carpet Catalog', icon: Package },
                { id: 'categories', label: 'Category Manager', icon: Tag },
                { id: 'brands', label: 'Brand & Looms Manager', icon: Award },
                { id: 'taxonomies', label: 'Relational Database', icon: Database },
                { id: 'inventory', label: 'Multi-Warehouse', icon: Warehouse },
                { id: 'orders', label: 'Orders & Invoices', icon: ShoppingBag },
                { id: 'receipts', label: 'Tax Receipts & VAT', icon: Receipt },
                { id: 'quotations', label: 'B2B RFQ Quotes', icon: FileText },
                { id: 'customers', label: 'Wholesale Groups', icon: Users },
                { id: 'payment_config', label: 'Payment & Accounts', icon: CreditCard },
                { id: 'site_cms', label: 'Website CMS & Banners', icon: Globe },
                { id: 'audit', label: 'Audit Trail Logs', icon: ShieldCheck }
              ].map((tab) => {
                const IconComp = tab.icon;
                const isActive = activeAdminTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveAdminTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20'
                        : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    <IconComp className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* ADMIN MODULE TAB CONTENT */}
            <div className="lg:col-span-4">
              {activeAdminTab === 'dashboard' && <AdminDashboard />}
              {activeAdminTab === 'products' && <ProductManager />}
              {activeAdminTab === 'categories' && <TaxonomyManager initialTab="categories" />}
              {activeAdminTab === 'brands' && <TaxonomyManager initialTab="brands" />}
              {activeAdminTab === 'taxonomies' && <TaxonomyManager initialTab="schema" />}
              {activeAdminTab === 'inventory' && <InventoryManager />}
              {activeAdminTab === 'orders' && <OrderManager />}
              {activeAdminTab === 'receipts' && <ReceiptsManager />}
              {activeAdminTab === 'quotations' && <QuotationManager />}
              {activeAdminTab === 'customers' && <CustomerManager />}
              {activeAdminTab === 'payment_config' && <PaymentGatewayManager />}
              {activeAdminTab === 'site_cms' && <WebsiteCmsManager />}
              {activeAdminTab === 'audit' && <AuditLogsView />}
            </div>

          </div>

        </div>
      )}

      {/* GLOBAL MODALS */}
      <AdminLoginModal />
      <RoomVisualizerModal />
      <CustomCarpetModal />
      <CartDrawer onOpenCheckout={() => setIsCheckoutOpen(true)} />
      <ComparisonModal />
      <WholesalePortalModal />
      <OrderTrackingModal />
      <MySqlExportModal />
      <CareGuideModal isOpen={isCareGuideModalOpen} onClose={() => setIsCareGuideModalOpen(false)} />

      {/* MOBILE FILTER DRAWER MODAL */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative w-[85%] max-w-sm bg-white h-full shadow-2xl z-10 flex flex-col p-5 overflow-y-auto space-y-5 border-e border-stone-200">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2 font-serif font-bold text-stone-900 text-sm">
                <SlidersHorizontal className="w-4 h-4 text-amber-700" />
                <span>Filter Carpet Catalog</span>
              </div>
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-lg bg-stone-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-1.5">
              <label className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Keyword Search</label>
              <div className="relative">
                <input
                  type="text"
                  value={filterState.searchQuery}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, searchQuery: e.target.value }))}
                  placeholder="Search name, SKU, wool..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-800 outline-none focus:border-amber-600"
                />
                {filterState.searchQuery && (
                  <button
                    onClick={() => setFilterState((prev) => ({ ...prev, searchQuery: '' }))}
                    className="absolute right-2.5 top-2.5 text-stone-400 hover:text-stone-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
              <p className="font-bold text-stone-900 uppercase tracking-wider text-[10px]">Carpet Category</p>
              {['All', 'Persian Carpets', 'Turkish Carpets', 'Vintage Carpets', 'Modern Minimalist', 'Silk Masterpieces', 'Wool Carpets', 'Outdoor Rugs'].map((cat) => (
                <label key={cat} className="flex items-center gap-2 cursor-pointer text-stone-700 hover:text-amber-800 font-medium">
                  <input
                    type="radio"
                    name="mobile-cat"
                    checked={filterState.category === cat}
                    onChange={() => setFilterState((prev) => ({ ...prev, category: cat }))}
                    className="accent-amber-600"
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>

            {/* Price Slider */}
            <div className="space-y-2 text-xs border-t border-stone-100 pt-4">
              <div className="flex justify-between items-center font-bold text-stone-900">
                <span>Max Base Price</span>
                <span className="font-mono text-amber-800">{formatPrice(filterState.maxPrice)}</span>
              </div>
              <input
                type="range"
                min="500"
                max="20000"
                step="500"
                value={filterState.maxPrice}
                onChange={(e) => setFilterState((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>

            {/* Apply & Reset Buttons */}
            <div className="pt-4 border-t border-stone-100 flex gap-2">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-amber-800 text-white rounded-xl text-xs font-bold shadow-sm"
              >
                Apply Filters ({filteredProducts.length})
              </button>
              <button
                onClick={() => { resetFilters(); setIsMobileFilterOpen(false); }}
                className="px-3 py-2.5 bg-stone-100 text-stone-700 rounded-xl text-xs font-bold border border-stone-200"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AdminProvider>
        <MainAppContent />
      </AdminProvider>
    </StoreProvider>
  );
}
