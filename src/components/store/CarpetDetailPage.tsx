import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import {
  ArrowLeft,
  Star,
  ShoppingBag,
  Heart,
  Maximize2,
  Ruler,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  MessageCircle,
  FileText,
  Calendar,
  Bell,
  Check,
  Home,
  CheckCircle2,
  TrendingDown,
  Info,
  Layers,
  Award,
  Plus,
  Share2,
  Download,
  FileDown,
  Copy
} from 'lucide-react';
import { Product, CarpetSize } from '../../types';
import { useStore } from '../../context/StoreContext';
import { translateProductName, translateMaterial, translateWeavingMethod, translateOrigin } from '../../utils/translations';
import { CustomerReview } from './CustomerReview';
import { TrustAndGuarantee } from './TrustAndGuarantee';


interface CarpetDetailPageProps {
  product: Product;
  onBack: () => void;
}

export const CarpetDetailPage: React.FC<CarpetDetailPageProps> = ({ product, onBack }) => {
  const {
    language,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    openRoomVisualizer,
    setIsCustomQuoteModalOpen,
    whatsappMessageBuilder,
    setSelectedProductDetail,
    products
  } = useStore();

  // Scroll to top on mount or product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product.id]);

  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomModalOpen, setIsZoomModalOpen] = useState(false);

  // Sizing mode: 'preset' | 'custom'
  const [sizeMode, setSizeMode] = useState<'preset' | 'custom'>('preset');
  const [selectedSize, setSelectedSize] = useState<CarpetSize>(product.sizes[0] || {
    id: 'sz-std',
    label: '6 x 9 ft',
    widthFeet: 6,
    lengthFeet: 9,
    areaSqFt: 54,
    priceMultiplier: 1.0
  });

  // Custom size inputs
  const [customWidthFt, setCustomWidthFt] = useState<number>(8);
  const [customLengthFt, setCustomLengthFt] = useState<number>(10);

  // Quantity
  const [quantity, setQuantity] = useState<number>(1);

  // Active accordion / tab section
  const [activeTab, setActiveTab] = useState<'specs' | 'craftsmanship' | 'roomguide' | 'care' | 'shipping'>('specs');

  // Home trial requested notice
  const [homeTrialSuccess, setHomeTrialSuccess] = useState(false);
  const [sampleRequested, setSampleRequested] = useState(false);

  // Price drop notification state
  const [priceDropAlertSet, setPriceDropAlertSet] = useState(false);
  const [targetAlertPrice, setTargetAlertPrice] = useState<string>('');

  // Complementary rug accessories selection
  const [includeUnderlayPad, setIncludeUnderlayPad] = useState(false);
  const [includeStainSpray, setIncludeStainSpray] = useState(false);

  // Review submission form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [userReview, setUserReview] = useState({ name: '', rating: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const images = product.images && product.images.length > 0
    ? product.images
    : ['https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80'];

  // Price calculations
  let calculatedUnitPrice = product.basePrice * selectedSize.priceMultiplier;
  let customSqFt = customWidthFt * customLengthFt;

  if (sizeMode === 'custom') {
    calculatedUnitPrice = customSqFt * product.pricePerSqFt;
  }

  const hasDiscount = Boolean(product.discountPercentage && product.discountPercentage > 0);
  const finalPrice = hasDiscount
    ? calculatedUnitPrice * (1 - (product.discountPercentage || 0) / 100)
    : calculatedUnitPrice;

  const originalPrice = calculatedUnitPrice;

  // Add accessory costs if selected
  const padCost = includeUnderlayPad ? selectedSize.areaSqFt * 4 : 0;
  const sprayCost = includeStainSpray ? 120 : 0;
  const totalOrderPrice = finalPrice * quantity + padCost + sprayCost;

  const isLiked = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Related carpets
  const relatedCarpets = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.brand === product.brand))
    .slice(0, 4);

  const handleAddToCart = () => {
    if (sizeMode === 'custom') {
      const customSizeObj: CarpetSize = {
        id: `custom-${customWidthFt}x${customLengthFt}`,
        label: `${customWidthFt}' x ${customLengthFt}' ft (Custom Size)`,
        widthFeet: customWidthFt,
        lengthFeet: customLengthFt,
        areaSqFt: customSqFt,
        priceMultiplier: 1.0
      };
      addToCart(product, customSizeObj, quantity, { widthFt: customWidthFt, lengthFt: customLengthFt });
    } else {
      addToCart(product, selectedSize, quantity);
    }
  };

  const handleBookHomeTrial = () => {
    setHomeTrialSuccess(true);
    setTimeout(() => setHomeTrialSuccess(false), 5000);
  };

  const handleRequestSample = () => {
    setSampleRequested(true);
    setTimeout(() => setSampleRequested(false), 5000);
  };

  const handleSetPriceDropAlert = () => {
    const alerts = JSON.parse(localStorage.getItem('priceDropAlerts') || '[]');
    const newAlert = {
      id: `pd-${product.id}-${Date.now()}`,
      sku: product.sku,
      productId: product.id,
      productName: product.name,
      currentPrice: finalPrice,
      targetPrice: targetAlertPrice ? Number(targetAlertPrice) : Math.round(finalPrice * 0.9),
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    alerts.push(newAlert);
    localStorage.setItem('priceDropAlerts', JSON.stringify(alerts));
    setPriceDropAlertSet(true);
  };

  const [copiedShareLink, setCopiedShareLink] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // Web Share API handler with Clipboard fallback
  const handleShareProduct = async () => {
    const shareData = {
      title: `${product.name} | Art Wool Carpet`,
      text: `Discover this luxury handcrafted ${product.category} (${product.specifications?.origin || 'Persian Heritage'}) on Art Wool Carpet Dubai.`,
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Share sheet dismissed or unsupported
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedShareLink(true);
        setTimeout(() => setCopiedShareLink(false), 3000);
      } catch (e) {
        alert(window.location.href);
      }
    }
  };

  // PDF Specification Sheet Generator
  const handleDownloadSpecSheet = () => {
    setIsGeneratingPdf(true);
    try {
      const doc = new jsPDF();

      // Top Dark Header
      doc.setFillColor(30, 27, 22);
      doc.rect(0, 0, 210, 32, 'F');

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(18);
      doc.setFont('helvetica', 'bold');
      doc.text('ART WOOL CARPET', 14, 18);

      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.text('LUXURY HANDCRAFTED CARPET SPECIFICATION SHEET', 14, 25);
      doc.text('DUBAI, UAE | WWW.ARTWOOLCARPET.COM', 132, 25);

      // Product Title & SKU
      doc.setTextColor(30, 27, 22);
      doc.setFontSize(15);
      doc.setFont('helvetica', 'bold');
      doc.text(product.name, 14, 46);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(120, 110, 100);
      doc.text(`SKU: ${product.sku}  |  Category: ${product.category}  |  Base Price: AED ${product.basePrice}`, 14, 53);

      // Gold Divider Line
      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.8);
      doc.line(14, 57, 196, 57);

      // Technical Specifications Table
      let y = 68;
      const addSpecRow = (label: string, value: string, isAlternate: boolean) => {
        if (isAlternate) {
          doc.setFillColor(248, 246, 240);
          doc.rect(14, y - 5, 182, 10, 'F');
        }
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.setTextColor(60, 50, 40);
        doc.text(label, 18, y);

        doc.setFont('helvetica', 'normal');
        doc.setTextColor(20, 20, 20);
        doc.text(value, 92, y);
        y += 12;
      };

      addSpecRow('Origin & Craftsmanship:', product.specifications?.origin || 'Tabriz, Iran', false);
      addSpecRow('Material Composition:', product.specifications?.material || '100% Ghazni Wool & Silk', true);
      addSpecRow('Weaving Technique:', product.specifications?.weavingMethod || 'Hand-Knotted', false);
      addSpecRow('Knot Density (KPSI):', `${product.specifications?.knotDensityPerSqIn || 120} Knots / Sq Inch`, true);
      addSpecRow('Pile Height Thickness:', product.specifications?.pileHeight || '8mm Luxury High Density', false);
      addSpecRow('Warp & Weft Foundation:', product.specifications?.warpMaterial || 'Cotton & Silk Foundation', true);
      addSpecRow('Dyeing Pigments:', '100% Organic Mineral & Vegetable Dyes', false);
      addSpecRow('Color Palette:', (product.colors || []).join(', ') || 'Natural Earth Tones', true);
      addSpecRow('Selected Size Dimension:', selectedSize.label, false);
      addSpecRow('Estimated Carpet Weight:', `${Math.round((selectedSize.areaSqFt || 54) * 0.38)} kg`, true);

      // Heritage & Authenticity Box
      y += 6;
      doc.setFillColor(254, 243, 199); // Amber tint
      doc.setDrawColor(245, 158, 11);
      doc.rect(14, y, 182, 35, 'FD');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(180, 83, 9);
      doc.text('Certified Authenticity & Quality Guarantee', 20, y + 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(70, 60, 50);
      const authText = "Each Art Wool Carpet is an authentic heirloom piece hand-woven by master weavers. Accompanied by official certificate of origin, anti-moth protection, and 10-year craftsmanship warranty. Clean professionally with eco-friendly wool wash.";
      doc.text(doc.splitTextToSize(authText, 170), 20, y + 18);

      // Footer
      doc.setDrawColor(220, 220, 220);
      doc.line(14, 272, 196, 272);
      doc.setFontSize(8);
      doc.setTextColor(130, 130, 130);
      doc.text(`Official Document Generated: ${new Date().toLocaleDateString('en-US', { dateStyle: 'full' })}`, 14, 280);
      doc.text('Art Wool Carpet Concierge: +971 4 388 9900 | concierge@artwoolcarpet.com', 14, 285);

      doc.save(`${product.sku}_Specification_Sheet.pdf`);
    } catch (err) {
      console.error('PDF Generation failed:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <div className="bg-amber-50/20 min-h-screen py-6 font-sans text-stone-900 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* TOP BREADCRUMB & BACK BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4 text-xs">
          <div className="flex items-center gap-2 text-stone-500 font-medium overflow-x-auto py-1">
            <button onClick={onBack} className="hover:text-amber-800 font-bold transition-colors cursor-pointer flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span>/</span>
            <button onClick={onBack} className="hover:text-amber-800 font-bold transition-colors cursor-pointer">
              {language === 'ar' ? 'السجاد والمفارش' : 'Carpets & Rugs'}
            </button>
            <span>/</span>
            <button onClick={onBack} className="hover:text-amber-800 font-bold transition-colors cursor-pointer">
              {product.category}
            </button>
            <span>/</span>
            <span className="text-stone-900 font-bold truncate max-w-[200px] sm:max-w-md">{translateProductName(product, language)}</span>
          </div>

          <button
            onClick={onBack}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-700 rtl:rotate-180" />
            <span>{language === 'ar' ? 'العودة لكتالوج السجاد' : 'Back to Carpet Catalog'}</span>
          </button>
        </div>

        {/* MAIN PRODUCT DETAIL GRID (CARPETCENTRE STYLE WITH LIGHT LUXURY THEME) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200/90 shadow-sm">
          
          {/* LEFT COLUMN: HIGH-RES GALLERY & VISUALIZER (6 / 12 COLS) */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* MAIN IMAGE DISPLAY FRAME */}
            <div className="relative aspect-[4/3] sm:aspect-[1/1] bg-stone-100 rounded-3xl overflow-hidden border border-stone-200 shadow-sm group">
              <img
                src={images[activeImageIndex] || images[0]}
                alt={product.name}
                loading="lazy"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-zoom-in"
                onClick={() => setIsZoomModalOpen(true)}
              />

              {/* FLOATING QUALITY BADGES - LIGHT LUXURY THEME */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {product.specifications?.weavingMethod === 'Hand-Knotted' && (
                  <span className="bg-amber-100 text-amber-900 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider border border-amber-300 shadow-sm flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-700" /> 100% Authentic Hand-Knotted
                  </span>
                )}
                {hasDiscount && (
                  <span className="bg-rose-600 text-white px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    Save {product.discountPercentage}% OFF
                  </span>
                )}
                <span className="bg-emerald-100 text-emerald-900 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold border border-emerald-300 shadow-sm flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-emerald-700" /> Free Home Trial UAE
                </span>
              </div>

              {/* FULL-SCREEN ZOOM BUTTON */}
              <button
                onClick={() => setIsZoomModalOpen(true)}
                className="absolute top-4 right-4 p-2.5 bg-white/95 hover:bg-white text-stone-900 rounded-2xl shadow-lg border border-stone-200 transition-all cursor-pointer"
                title="Expand Full Resolution Photo"
              >
                <Maximize2 className="w-4 h-4 text-amber-800" />
              </button>

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-[11px] font-mono font-bold text-stone-900 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-stone-200/90 shadow-sm">
                <span>SKU: {product.sku}</span>
                <span>Origin: {product.specifications?.origin || 'Tabriz, Iran'}</span>
              </div>
            </div>

            {/* THUMBNAIL STRIP */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
                {images.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                      activeImageIndex === idx
                        ? 'border-amber-700 ring-2 ring-amber-500/30 scale-105 shadow-xs'
                        : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} loading="lazy" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* TRY IN ROOM VISUALIZER (AR) BANNER - LIGHT THEME */}
            <div className="bg-gradient-to-r from-amber-100/90 via-stone-100 to-amber-50 text-stone-900 p-5 rounded-2xl border border-amber-300/80 shadow-xs flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-800" />
                  <span className="font-serif font-bold text-sm text-stone-900">
                    {language === 'ar' ? 'عاين السجادة في مجلسك أو غرفتك' : 'Visualize in Your Living Space'}
                  </span>
                </div>
                <p className="text-xs text-stone-700">
                  {language === 'ar'
                    ? 'ارفع صورة غرفتك لرؤية السجادة بأبعاد ثلاثية واقعية في منزل كقبل الشراء.'
                    : 'Upload your room photograph to view this exact rug scaled in 3D perspective before ordering.'}
                </p>
              </div>

              <button
                onClick={() => openRoomVisualizer(product)}
                className="px-5 py-2.5 bg-amber-800 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer"
              >
                <Maximize2 className="w-4 h-4 text-amber-300" />
                <span>{language === 'ar' ? 'تشغيل المعاينة الواقعية AR' : 'Launch AR Room Visualizer'}</span>
              </button>
            </div>

            {/* FREE SAMPLE SWATCH REQUEST BUTTON - LIGHT THEME */}
            <div className="bg-amber-50/70 border border-amber-200 p-4 rounded-2xl flex items-center justify-between text-xs gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg border border-amber-300 shadow-xs">
                  🧶
                </div>
                <div>
                  <p className="font-bold text-stone-900">
                    {language === 'ar' ? 'تريد لمس وفحص جودة الصوف والحرير؟' : 'Need to touch the wool & silk texture?'}
                  </p>
                  <p className="text-stone-600">
                    {language === 'ar' ? 'نرسل عينة مجانية بمقاس 10×10 سم إلى أي مكان في الإمارات.' : 'We send free 10x10cm material swatches anywhere in the UAE.'}
                  </p>
                </div>
              </div>

              <button
                onClick={handleRequestSample}
                className="px-4 py-2 bg-stone-900 hover:bg-amber-700 text-white font-bold rounded-xl transition-all cursor-pointer flex-shrink-0"
              >
                {sampleRequested
                  ? (language === 'ar' ? 'تم طلب العينة بنجاح!' : 'Sample Request Sent!')
                  : (language === 'ar' ? 'طلب عينة صوف مجانية' : 'Request Sample Swatch')}
              </button>
            </div>

            {/* NOTIFY ME ON PRICE DROP MODULE */}
            <div className="bg-gradient-to-r from-orange-50 via-amber-50 to-stone-50 border border-amber-200 p-5 rounded-2xl space-y-3 text-xs shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-amber-800" />
                  <span className="font-serif font-bold text-stone-900 text-sm">
                    {language === 'ar' ? 'تنبيه عند انخفاض السعر' : 'Notify Me On Price Drop'}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-200/80 px-2.5 py-0.5 rounded-full">
                  SKU: {product.sku}
                </span>
              </div>

              <p className="text-stone-600 leading-relaxed">
                {language === 'ar'
                  ? 'احفظ اهتمامك بالسجادة لتصلك إشعارات فورية عبر الرسائل عند توفر خصومات على هذا الصنف.'
                  : 'Save your interest for this rug and receive an instant SMS / Email alert when price drops below your target.'}
              </p>

              {priceDropAlertSet ? (
                <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl flex items-center gap-2 font-bold animate-fadeIn">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>
                    {language === 'ar'
                      ? `تم تفعيل تنبيه الخصم للرمز #${product.sku}! تم حفظه في إشعارات حسابك.`
                      : `Price Drop Alert active for SKU #${product.sku}! Saved in your account notifications.`}
                  </span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder={language === 'ar' ? `السعر المستهدف (مثلاً ${Math.round(finalPrice * 0.9)})` : `Target Price (e.g. ${Math.round(finalPrice * 0.9)})`}
                    value={targetAlertPrice}
                    onChange={(e) => setTargetAlertPrice(e.target.value)}
                    className="flex-1 bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-900 font-bold outline-none"
                  />
                  <button
                    onClick={handleSetPriceDropAlert}
                    className="px-4 py-2 bg-amber-800 hover:bg-amber-700 text-white font-bold rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
                  >
                    <TrendingDown className="w-4 h-4 text-amber-200" />
                    <span>{language === 'ar' ? 'تفعيل التنبيه' : 'Set Alert'}</span>
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: BUYING & SPECIFICATIONS PANEL (6 / 12 COLS) */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            
            <div className="space-y-4">
              
              {/* BRAND / COLLECTION BADGE */}
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-900 bg-amber-100/90 px-3 py-1 rounded-lg border border-amber-300">
                  {product.brand || 'ART WOOL HERITAGE COLLECTION'}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isLiked ? 'bg-rose-50 border-rose-200 text-rose-600' : 'bg-stone-50 border-stone-200 text-stone-500 hover:text-stone-900'
                    }`}
                    title="Add to Wishlist"
                  >
                    <Heart className="w-4 h-4 fill-current" />
                  </button>
                  <button
                    onClick={() => toggleCompare(product)}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      isCompared ? 'bg-amber-50 border-amber-200 text-amber-800 font-bold' : 'bg-stone-50 border-stone-200 text-stone-500 hover:text-stone-900'
                    }`}
                    title="Compare Side-by-Side"
                  >
                    <Layers className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* TITLE */}
              <h1 className="font-serif font-bold text-2xl sm:text-3xl text-stone-900 leading-tight">
                {translateProductName(product, language)}
              </h1>


              {/* RATINGS & REVIEW COUNT */}
              <div className="flex items-center gap-3 text-xs border-b border-stone-100 pb-3">
                <div className="flex items-center text-amber-500">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.floor(product.rating || 5) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`} />
                  ))}
                </div>
                <span className="font-bold text-stone-900">{product.rating || 4.9} / 5.0</span>
                <span className="text-stone-400">•</span>
                <span className="text-stone-600 hover:underline cursor-pointer">
                  ({product.reviewCount || 28} {language === 'ar' ? 'تقييم موثق من مشتري السجاد' : 'verified artisan reviews'})
                </span>
                <span className="text-stone-400">•</span>
                <span className="text-emerald-800 font-bold bg-emerald-100 px-2 py-0.5 rounded border border-emerald-300">
                  {language === 'ar' ? 'متوفر بالمخزن والمعرض' : 'In Stock (Showroom Ready)'}
                </span>
              </div>

              {/* PRICING SECTION */}
              <div className="bg-gradient-to-r from-amber-50/60 to-stone-50 p-5 rounded-2xl border border-amber-200/80 space-y-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif font-bold text-3xl sm:text-4xl text-stone-900">
                    {formatPrice(finalPrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-stone-400 line-through text-lg font-medium">
                      {formatPrice(originalPrice)}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-stone-600 font-medium">
                    {language === 'ar' ? 'شامل 5% ضريبة القيمة المضافة وتوصيل مجاني مع التركيب' : 'Includes 5% UAE VAT & Free White-Glove Shipping'}
                  </span>
                  <span className="font-mono font-bold text-amber-900 bg-amber-200/80 px-2.5 py-1 rounded-md border border-amber-300">
                    ~{formatPrice(product.pricePerSqFt || 80)} / {language === 'ar' ? 'قدم2' : 'sq ft'}
                  </span>
                </div>
              </div>

              {/* CARPET SIZING SELECTOR (PRESET VS BESPOKE CUSTOM) */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-900 uppercase tracking-wider">
                    {language === 'ar' ? 'اختر مقاس السجادة:' : 'Select Rug Size'}
                  </span>
                  
                  {/* Mode Switcher */}
                  <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
                    <button
                      type="button"
                      onClick={() => setSizeMode('preset')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        sizeMode === 'preset' ? 'bg-amber-800 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {language === 'ar' ? 'مقاسات قياسية' : 'Standard Sizes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSizeMode('custom')}
                      className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                        sizeMode === 'custom' ? 'bg-amber-800 text-white shadow-xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {language === 'ar' ? 'تفصيل حسب المساحة' : 'Custom Dimensions'}
                    </button>
                  </div>
                </div>

                {/* PRESET SIZES GRID */}
                {sizeMode === 'preset' ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                    {(product.sizes || []).map((sz) => {
                      const isSelected = selectedSize.id === sz.id;
                      const szPrice = product.basePrice * sz.priceMultiplier;
                      return (
                        <button
                          key={sz.id}
                          type="button"
                          onClick={() => setSelectedSize(sz)}
                          className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'border-amber-700 bg-amber-100/70 ring-2 ring-amber-500/30 shadow-xs'
                              : 'border-stone-200 bg-white hover:border-amber-400 text-stone-700'
                          }`}
                        >
                          <span className="font-bold text-stone-900">{sz.label}</span>
                          <span className="text-[10px] text-stone-500 font-mono">
                            {sz.areaSqFt} {language === 'ar' ? 'قدم2' : 'sq ft'} ({Math.round(sz.areaSqFt * 0.0929)} م²)
                          </span>
                          <span className="font-serif font-bold text-amber-900 text-xs mt-1">
                            {formatPrice(szPrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  /* BESPOKE CUSTOM SIZING CALCULATOR */
                  <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-amber-900 font-bold">
                      <Ruler className="w-4 h-4 text-amber-700" />
                      <span>{language === 'ar' ? 'حاسبة تفصيل السجاد والتسريح المخصص' : 'Custom Room Sizing Calculator'}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-stone-700 font-semibold mb-1">{language === 'ar' ? 'العرض (بالأقدام)' : 'Width (Feet)'}</label>
                        <input
                          type="number"
                          min="3"
                          max="30"
                          value={customWidthFt}
                          onChange={(e) => setCustomWidthFt(Math.max(1, Number(e.target.value)))}
                          className="w-full bg-white border border-stone-300 rounded-xl p-2.5 outline-none font-bold text-stone-900 text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-stone-700 font-semibold mb-1">{language === 'ar' ? 'الطول (بالأقدام)' : 'Length (Feet)'}</label>
                        <input
                          type="number"
                          min="3"
                          max="40"
                          value={customLengthFt}
                          onChange={(e) => setCustomLengthFt(Math.max(1, Number(e.target.value)))}
                          className="w-full bg-white border border-stone-300 rounded-xl p-2.5 outline-none font-bold text-stone-900 text-center"
                        />
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-amber-200/60 font-mono text-stone-800 border-t">
                      <span>{language === 'ar' ? 'المساحة المحسوبة:' : 'Calculated Area:'} <strong>{customSqFt} {language === 'ar' ? 'قدم2' : 'Sq Ft'}</strong></span>
                      <span>{language === 'ar' ? 'التكلفة:' : 'Quote:'} <strong className="text-amber-900 font-serif text-base">{formatPrice(customSqFt * product.pricePerSqFt)}</strong></span>
                    </div>
                  </div>
                )}
              </div>

              {/* COMPLEMENTARY RUG ACCESSORIES BUNDLE */}
              <div className="bg-stone-50 border border-stone-200/90 p-4 rounded-2xl space-y-2 text-xs">
                <span className="font-bold text-stone-900 block uppercase tracking-wider text-[11px]">
                  {language === 'ar' ? 'ملحقات إضافية لحماية وتحسين السجاد' : 'Enhance & Protect Your Carpet'}
                </span>
                
                <label className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-stone-200 cursor-pointer hover:border-amber-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeUnderlayPad}
                      onChange={(e) => setIncludeUnderlayPad(e.target.checked)}
                      className="w-4 h-4 text-amber-700 rounded border-stone-300 focus:ring-amber-500"
                    />
                    <div>
                      <p className="font-bold text-stone-900">
                        {language === 'ar' ? 'لباد مانع للانزلاق وحامي للأرضيات' : 'Anti-Slip Felt Underlayment Pad'}
                      </p>
                      <p className="text-[10px] text-stone-500">
                        {language === 'ar' ? 'يزيد من عمر السجادة ويمنح راحة إضافية للقدمين' : 'Extends carpet lifespan & cushions marble floors'}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-amber-900 font-mono">+{formatPrice(selectedSize.areaSqFt * 4)}</span>
                </label>

                <label className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-stone-200 cursor-pointer hover:border-amber-300 transition-colors">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={includeStainSpray}
                      onChange={(e) => setIncludeStainSpray(e.target.checked)}
                      className="w-4 h-4 text-amber-700 rounded border-stone-300 focus:ring-amber-500"
                    />
                    <div>
                      <p className="font-bold text-stone-900">
                        {language === 'ar' ? 'بخاخ تنظيف وحماية السجاد العضوي (500 مل)' : 'Eco Wool Stain Care Spray (500ml)'}
                      </p>
                      <p className="text-[10px] text-stone-500">
                        {language === 'ar' ? 'منظف آمن ومخصص لإزالة بقع القهوة والسوائل' : 'Natural organic cleaner for coffee & spill defense'}
                      </p>
                    </div>
                  </div>
                  <span className="font-bold text-amber-900 font-mono">+{formatPrice(120)}</span>
                </label>
              </div>

              {/* FREE HOME TRIAL BOOKING IN DUBAI - BEAUTIFUL LIGHT LUXURY THEME */}
              <div className="bg-gradient-to-br from-amber-50 via-stone-50 to-amber-100/60 text-stone-900 p-5 rounded-2xl space-y-2.5 text-xs border border-amber-300/80 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-amber-800" />
                    <span className="font-serif font-bold text-stone-900 text-sm">
                      {language === 'ar' ? 'خدمة التجربة والمعاينة المنزلية المجانية' : 'Free Home Trial in Dubai & UAE'}
                    </span>
                  </div>
                  <span className="bg-amber-800 text-white font-bold px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider">
                    {language === 'ar' ? 'بدون التزام بالشراء' : 'No Purchase Required'}
                  </span>
                </div>
                <p className="text-stone-700 leading-relaxed">
                  {language === 'ar'
                    ? 'تريد التأكد من تناسق السجادة مع إضاءة وأثاث غرفتك؟ نصلك حتى باب فيلتك مع خيارات إضافية للمعاينة الحية.'
                    : 'Unsure how this color looks under your villa lighting? We deliver this carpet plus 2 matching options directly to your doorstep for a live test.'}
                </p>

                <button
                  type="button"
                  onClick={handleBookHomeTrial}
                  className="w-full py-2.5 bg-amber-800 hover:bg-amber-700 text-white font-bold rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-200" />
                  <span>
                    {homeTrialSuccess
                      ? (language === 'ar' ? 'تم حجز موعد المعاينة! سيتصل بك فريقنا الفني' : 'Home Trial Reserved! Our Concierge will Call You')
                      : (language === 'ar' ? 'حجز موعد معاينة منزلية مجاناً' : 'Book Free Home Trial Appointment')}
                  </span>
                </button>
              </div>

              {/* QUANTITY & PRIMARY ACTION BUTTONS */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3">
                  {/* Quantity selector */}
                  <div className="flex items-center bg-stone-100 border border-stone-300 rounded-2xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-9 h-9 flex items-center justify-center font-bold text-stone-700 hover:bg-white rounded-xl transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-10 text-center font-mono font-bold text-stone-900 text-sm">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center font-bold text-stone-700 hover:bg-white rounded-xl transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* ADD TO BAG BUTTON */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 py-4 bg-amber-800 hover:bg-amber-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-amber-800/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-5 h-5 text-amber-200" />
                    <span>
                      {language === 'ar'
                        ? `إضافة السجادة لسلة التسوق (${formatPrice(totalOrderPrice)})`
                        : `ADD TO SHOPPING BAG (${formatPrice(totalOrderPrice)})`}
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {/* WHATSAPP DIRECT PURCHASE */}
                  <a
                    href={whatsappMessageBuilder(product, sizeMode === 'custom' ? `${customWidthFt}x${customLengthFt} ft (Custom)` : selectedSize.label)}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>{language === 'ar' ? 'طلب مباشر عبر الواتساب' : 'Order via WhatsApp'}</span>
                  </a>

                  {/* REQUEST B2B / WHOLESALE QUOTE */}
                  <button
                    onClick={() => setIsCustomQuoteModalOpen(true)}
                    className="py-3 bg-stone-100 hover:bg-stone-200 text-stone-900 border border-stone-300 font-bold text-xs rounded-2xl transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-amber-800" />
                    <span>{language === 'ar' ? 'طلب عرض سعر للمشاريع B2B' : 'Request B2B Quote'}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  {/* SHARE PRODUCT BUTTON */}
                  <button
                    type="button"
                    onClick={handleShareProduct}
                    className="py-2.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold text-xs rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {copiedShareLink ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" />
                        <span className="text-emerald-700">{language === 'ar' ? 'تم نسخ الرابط!' : 'Link Copied!'}</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4 text-amber-700" />
                        <span>{language === 'ar' ? 'مشاركة المنتج' : 'Share Product'}</span>
                      </>
                    )}
                  </button>

                  {/* DOWNLOAD SPECIFICATION SHEET PDF */}
                  <button
                    type="button"
                    onClick={handleDownloadSpecSheet}
                    disabled={isGeneratingPdf}
                    className="py-2.5 bg-amber-100/80 hover:bg-amber-200/90 text-amber-950 border border-amber-300 font-bold text-xs rounded-2xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <FileDown className="w-4 h-4 text-amber-800" />
                    <span>
                      {isGeneratingPdf
                        ? (language === 'ar' ? 'جاري تجهيز الـ PDF...' : 'Creating PDF...')
                        : (language === 'ar' ? 'تحميل كشف المواصفات PDF' : 'Download Spec Sheet PDF')}
                    </span>
                  </button>
                </div>
              </div>

              {/* VALUE & TRUST PROPOSITIONS */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-200 text-xs">
                <div className="flex items-start gap-2.5">
                  <Truck className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      {language === 'ar' ? 'توصيل سريع بالإمارات' : 'Express UAE Delivery'}
                    </p>
                    <p className="text-stone-500 text-[11px]">
                      {language === 'ar' ? 'خلال 24-48 ساعة في دبي وأبوظبي' : '24-48 Hours in Dubai & Abu Dhabi'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <RotateCcw className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      {language === 'ar' ? 'إرجاع مجاني خلال 14 يوماً' : '14-Day Risk-Free Returns'}
                    </p>
                    <p className="text-stone-500 text-[11px]">
                      {language === 'ar' ? 'استلام مجاني عند عدم الرضا التام' : 'Free pickup if not 100% satisfied'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      {language === 'ar' ? 'شهادة أصالة معتمدة' : 'Artisan Authenticity'}
                    </p>
                    <p className="text-stone-500 text-[11px]">
                      {language === 'ar' ? 'تتضمن شهادة مختومة وموقعة' : 'Hand-signed certificate included'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Sparkles className="w-5 h-5 text-amber-800 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-stone-900">
                      {language === 'ar' ? 'قسيمة غسيل مجانية' : 'Complimentary Clean'}
                    </p>
                    <p className="text-stone-500 text-[11px]">
                      {language === 'ar' ? 'قسيمة للغسيل التخصصي الأول' : 'First annual washing voucher'}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* TRUST & GUARANTEE COMPONENT */}
        <TrustAndGuarantee />

        {/* ACCORDION / TABBED INFORMATION SECTION */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
          
          {/* TAB BUTTONS */}
          <div className="flex flex-wrap items-center gap-3 border-b border-stone-200 pb-4 text-xs font-bold">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'specs'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {language === 'ar' ? 'المواصفات الفنية' : 'Master Specifications'}
            </button>
            <button
              onClick={() => setActiveTab('craftsmanship')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'craftsmanship'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {language === 'ar' ? 'طريقة الحياكة والمصدر' : 'Craftsmanship & Origin'}
            </button>
            <button
              onClick={() => setActiveTab('roomguide')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'roomguide'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {language === 'ar' ? 'دليل المقاسات للمجلس والغرف' : 'Room Sizing Guide'}
            </button>
            <button
              onClick={() => setActiveTab('care')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'care'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {language === 'ar' ? 'دليل العناية والغسيل' : 'Care & Maintenance'}
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
                activeTab === 'shipping'
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {language === 'ar' ? 'التوصيل والمعاينة المنزلية' : 'Delivery & Home Trial Policy'}
            </button>
          </div>

          {/* TAB 1: SPECIFICATIONS */}
          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs animate-fadeIn">
              <div className="space-y-3">
                <h3 className="font-serif font-bold text-stone-900 text-base">
                  {language === 'ar' ? 'المواصفات الفنية الرئيسية للسجادة' : 'Key Carpet Technical Attributes'}
                </h3>
                <div className="bg-stone-50 rounded-2xl border border-stone-200 divide-y divide-stone-200">
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'تركيبة المواد:' : 'Material Composition:'}</span>
                    <strong className="text-stone-900 font-semibold">{translateMaterial(product.specifications?.material || '100% Ghazni Wool', language)}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'طريقة الحياكة:' : 'Weaving Method:'}</span>
                    <strong className="text-stone-900 font-semibold">{translateWeavingMethod(product.specifications?.weavingMethod || 'Hand-Knotted', language)}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'كثافة العقد (عقدة/بوصة2):' : 'Knot Density (KPSI):'}</span>
                    <strong className="text-stone-900 font-semibold">{product.specifications?.knotDensityPerSqIn || 120} {language === 'ar' ? 'عقدة / بوصة2' : 'Knots / Sq Inch'}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'بلد المنشأ / المنطقة:' : 'Origin / Region:'}</span>
                    <strong className="text-stone-900 font-semibold">{translateOrigin(product.specifications?.origin || 'Tabriz, Iran', language)}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'نمط النقوش والتصميم:' : 'Design Style / Pattern:'}</span>
                    <strong className="text-stone-900 font-semibold">{product.specifications?.pattern || (language === 'ar' ? 'نقوش ميدالية فارسية عريقة' : 'Vintage Persian Medallion')}</strong>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif font-bold text-stone-900 text-base">
                  {language === 'ar' ? 'الأبعاد وسمك السجادة والخلفية' : 'Dimensions & Backing Structure'}
                </h3>
                <div className="bg-stone-50 rounded-2xl border border-stone-200 divide-y divide-stone-200">
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'ارتفاع الوبر:' : 'Pile Height:'}</span>
                    <strong className="text-stone-900 font-semibold">{product.specifications?.pileHeightMm || 10} {language === 'ar' ? 'مم (ناعم وفاخر)' : 'mm (Ultra Soft)'}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'الألوان الأساسية:' : 'Primary Colors:'}</span>
                    <strong className="text-stone-900 font-semibold">{product.specifications?.primaryColor || (language === 'ar' ? 'رمادي داكن وعاجي' : 'Charcoal & Ivory')}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'الملائمة للأرضيات:' : 'Floor Compatibility:'}</span>
                    <strong className="text-stone-900 font-semibold">{language === 'ar' ? 'التدفئة الأرضية، الرخام، الباركيه الخشبي' : 'Underfloor Heating, Marble, Hardwood'}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'نوع الخلفية:' : 'Backing Type:'}</span>
                    <strong className="text-stone-900 font-semibold">{language === 'ar' ? 'قطن مع طبقة لاتكس طبيعي مانع للانزلاق' : 'Cotton & Natural Latex Anti-Slip'}</strong>
                  </div>
                  <div className="p-3.5 flex justify-between">
                    <span className="text-stone-500 font-medium">{language === 'ar' ? 'الرمز الشريطي / التسلسلي:' : 'Barcode / Serial Tag:'}</span>
                    <strong className="text-stone-900 font-mono">{product.barcode || '890123456701'}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CRAFTSMANSHIP */}
          {activeTab === 'craftsmanship' && (
            <div className="space-y-4 text-xs text-stone-700 leading-relaxed animate-fadeIn">
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                {language === 'ar' ? 'تراث الحياكة العريقة بالسجاد اليدوي' : 'The Heritage of Hand-Knotted Mastery'}
              </h3>
              <p>
                {language === 'ar'
                  ? `كل عقدة في سجادة ${translateProductName(product, language)} تم ربطها يدوياً بعناية بواسطة نساجين ماهرين باستخدام أنوال تقليدية موروثة عبر الأجيال.`
                  : `Every single knot in the ${product.name} is individually hand-bound by master weavers utilizing centuries-old loom techniques passed down through generations.`}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-1">
                  <p className="font-bold text-amber-900 text-sm">{language === 'ar' ? 'أصباغ نباتية طبيعية' : 'Natural Vegetable Dyes'}</p>
                  <p className="text-stone-600 text-[11px]">
                    {language === 'ar'
                      ? 'مصبوغة باستخدام النيلين الطبيعي وقشور الرمان وجذور الفوة لألوان ثابتة ودافئة.'
                      : 'Dyed using organic indigo, pomegranate rind, and madder root for deep, colorfast resilience.'}
                  </p>
                </div>
                <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-1">
                  <p className="font-bold text-amber-900 text-sm">{language === 'ar' ? 'صوف جبال الغزني المغزول يدوياً' : 'Hand-Spun High Plateau Wool'}</p>
                  <p className="text-stone-600 text-[11px]">
                    {language === 'ar'
                      ? 'صوف طبيعي فاخر يمتاز بالليونة والمتانة والنعومة الحريرية العالية.'
                      : 'Harvested from Ghazni mountain sheep for maximum lanolin moisture and silky durability.'}
                  </p>
                </div>
                <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl space-y-1">
                  <p className="font-bold text-amber-900 text-sm">{language === 'ar' ? 'حياكة تستغرق 6 إلى 8 أشهر' : '6-8 Months Loom Crafting'}</p>
                  <p className="text-stone-600 text-[11px]">
                    {language === 'ar'
                      ? 'تستغرق ما يصل إلى 240 يوماً من العمل اليدوي الدقيق لإنجاز قطعة واحدة.'
                      : "Takes up to 240 days of painstaking hand labor to complete a single 8'x10' masterpiece."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ROOM SIZING & LAYOUT GUIDE */}
          {activeTab === 'roomguide' && (
            <div className="space-y-4 text-xs text-stone-700 leading-relaxed animate-fadeIn">
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                {language === 'ar' ? 'توصيات توزيع الأثاث واختيار مقاس السجادة' : 'Furniture Placement & Rug Sizing Recommendations'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg border border-amber-200">
                    🛋️
                  </div>
                  <h4 className="font-bold text-stone-900 text-sm">{language === 'ar' ? 'ترتيب غرفة المعيشة والمجلس' : 'Living Room Setup'}</h4>
                  <p className="text-[11px] text-stone-600">
                    {language === 'ar'
                      ? 'مقاس 8×10 قدم أو 9×12 قدم: تثبت الأرجل الأمامية للكنب على السجادة لتعطي اتساعاً وفخامة للمجلس.'
                      : "8' x 10' or 9' x 12': Front legs of sofa and armchairs should rest comfortably on the rug. Leaves 12-18 inches of exposed floor around borders."}
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg border border-amber-200">
                    🍽️
                  </div>
                  <h4 className="font-bold text-stone-900 text-sm">{language === 'ar' ? 'غرفة الطعام وغرفة الأكل' : 'Dining Room Placement'}</h4>
                  <p className="text-[11px] text-stone-600">
                    {language === 'ar'
                      ? 'مقاس 8×10 قدم أو 10×14 قدم: تمتد السجادة 60 سم على الأقل خارج حدود الطاولة لضمان ثبات الكراسي أثناء السحب.'
                      : "8' x 10' or 10' x 14': Rug should extend at least 24 inches beyond table on all sides so chair legs stay on carpet when pulled out."}
                  </p>
                </div>

                <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-lg border border-amber-200">
                    🛏️
                  </div>
                  <h4 className="font-bold text-stone-900 text-sm">{language === 'ar' ? 'تنسيق غرفة النوم' : 'Bedroom Layout'}</h4>
                  <p className="text-[11px] text-stone-600">
                    {language === 'ar'
                      ? 'سرير ماستر (9×12 قدم) / سرير مزدوج (8×10 قدم): توضع السجادة بشكل عرضي أسفل السرير لراحة قدميك عند الاستيقاظ.'
                      : "King (9' x 12') / Queen (8' x 10'): Place rug perpendicular under bed stopping 12\" before nightstands for soft stepping."}
                  </p>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: CARE INSTRUCTIONS */}
          {activeTab === 'care' && (
            <div className="space-y-4 text-xs text-stone-700 leading-relaxed animate-fadeIn">
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                {language === 'ar' ? 'دليل العناية بالسجاد الفاخر من الصوف والحرير' : 'Maintaining Your Luxury Wool & Silk Carpet'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>{language === 'ar' ? 'التنظيف بالمكنسة:' : 'Vacuuming:'}</strong>{' '}
                    {language === 'ar' ? 'استخدم المكنسة الكهربائية أسبوعياً بدون فرك قوي للحفاظ على الألياف.' : 'Vacuum weekly without a beater brush to preserve wool pile fibers.'}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? 'التعامل مع البقع:' : 'Spill Response:'}</strong>{' '}
                    {language === 'ar' ? 'جفف البقع فوراً بقطعة قماش قطنية جافة ولا تفرك بقوة.' : 'Blot immediately with a clean dry cotton cloth. Never rub vigorously.'}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? 'التعرض لأشعة الشمس:' : 'Sunlight Exposure:'}</strong>{' '}
                    {language === 'ar' ? 'قم بتدوير السجادة 180 درجة كل 6 أشهر لضمان توزيع المتانة والألوان.' : 'Rotate carpet 180° every 6 months to ensure uniform wear.'}
                  </li>
                </ul>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>{language === 'ar' ? 'التنظيف المتخصص:' : 'Professional Cleaning:'}</strong>{' '}
                    {language === 'ar' ? 'اغسل السجادة كل 2-3 سنوات عبر مركز الخدمة المعتمد لدينا.' : "Wash every 2-3 years through Carpet Centre's certified washing service."}
                  </li>
                  <li>
                    <strong>{language === 'ar' ? 'استخدام اللباد:' : 'Underlayment Padding:'}</strong>{' '}
                    {language === 'ar' ? 'ضع لباداً مانعاً للانزلاق أسفل السجادة لحماية الأرضية وحفظ السجادة.' : 'Always place a quality non-slip rug pad underneath to cushion wear.'}
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* TAB 5: SHIPPING & HOME TRIAL */}
          {activeTab === 'shipping' && (
            <div className="space-y-4 text-xs text-stone-700 leading-relaxed animate-fadeIn">
              <h3 className="font-serif font-bold text-stone-900 text-lg">
                {language === 'ar' ? 'خدمة التوصيل الشامل والمعاينة المنزلية' : 'White-Glove Delivery & Free In-Home Trial'}
              </h3>
              <p>
                {language === 'ar'
                  ? 'نقدم خدمة توصيل مجانية شاملة الفرد وتنسيق السجادة في موقعك بكافة الإمارات السبع.'
                  : 'We offer complimentary white-glove delivery, unrolling, and furniture placement across all seven Emirates in the UAE.'}
              </p>
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <p className="font-bold text-stone-900">{language === 'ar' ? 'دبي والشارقة' : 'Dubai & Sharjah'}</p>
                  <p className="text-stone-500">{language === 'ar' ? 'توصيل في نفس اليوم أو خلال 24 ساعة' : 'Same Day or 24-Hour Express'}</p>
                </div>
                <div>
                  <p className="font-bold text-stone-900">{language === 'ar' ? 'أبوظبي والعين' : 'Abu Dhabi & Al Ain'}</p>
                  <p className="text-stone-500">{language === 'ar' ? 'توصيل مبرمج في اليوم التالي' : 'Next Day Scheduled Delivery'}</p>
                </div>
                <div>
                  <p className="font-bold text-stone-900">{language === 'ar' ? 'دول الخليج والشحن الدولي' : 'GCC & Global Shipping'}</p>
                  <p className="text-stone-500">{language === 'ar' ? 'خلال 3-5 أيام عبر دي إتش إل السريع' : '3-5 Days via DHL Express'}</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* CUSTOMER REVIEWS & STAR RATINGS MODULE */}
        <CustomerReview product={product} />

        {/* RELATED CARPETS / "YOU MAY ALSO LIKE" */}
        {relatedCarpets.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-serif font-bold text-stone-900 text-xl">
              {language === 'ar' ? 'قد يعجبك أيضاً' : 'You May Also Like'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedCarpets.map((relProd) => (
                <div
                  key={relProd.id}
                  onClick={() => {
                    setSelectedProductDetail(relProd);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer group p-4 space-y-3"
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100 relative">
                    <img
                      src={relProd.images[0]}
                      alt={translateProductName(relProd, language)}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-800 uppercase">{relProd.category}</span>
                    <h4 className="font-serif font-bold text-stone-900 text-sm line-clamp-1">{translateProductName(relProd, language)}</h4>
                    <p className="font-serif font-bold text-stone-900 text-sm mt-1">{formatPrice(relProd.basePrice)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FULL SCREEN IMAGE ZOOM MODAL - LUXURY LIGHT BACKDROP */}
      {isZoomModalOpen && (
        <div className="fixed inset-0 z-50 bg-stone-900/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setIsZoomModalOpen(false)}
              className="absolute -top-12 right-0 text-white bg-amber-800 px-4 py-1.5 rounded-full hover:bg-amber-700 transition-colors cursor-pointer text-xs font-bold shadow-md"
            >
              {language === 'ar' ? '✕ إغلاق العرض عالي الدقة' : '✕ Close High-Res View'}
            </button>
            <img
              src={images[activeImageIndex] || images[0]}
              alt="High Resolution Carpet Detail"
              loading="lazy"
              className="max-h-[85vh] w-auto object-contain rounded-2xl border border-white/20 shadow-2xl"
            />
          </div>
        </div>
      )}

    </div>
  );
};
