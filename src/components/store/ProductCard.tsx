import React, { useState } from 'react';
import {
  Heart,
  Star,
  Eye,
  ShoppingBag,
  Grid,
  Ruler,
  Maximize2,
  Check,
  MessageCircle,
  Sparkles,
  Zap,
  Clock,
  X,
  ShieldCheck,
  ChevronRight,
  ChevronLeft,
  Layers,
  MapPin,
  Search,
  ZoomIn
} from 'lucide-react';
import { Product, CarpetSize } from '../../types';
import { useStore } from '../../context/StoreContext';
import { t, translateMaterial, translateOrigin, translateWeavingMethod, translateProductName } from '../../utils/translations';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    language,
    formatPrice,
    addToCart,
    toggleWishlist,
    isInWishlist,
    toggleCompare,
    isInCompare,
    setSelectedProductDetail,
    openRoomVisualizer,
    whatsappMessageBuilder
  } = useStore();

  const [selectedSize, setSelectedSize] = useState<CarpetSize>(product.sizes[0] || {
    id: 'sz-std',
    label: 'Standard',
    widthFeet: 6,
    lengthFeet: 9,
    areaSqFt: 54,
    priceMultiplier: 1.0
  });

  const [imageIndex, setImageIndex] = useState(0);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const calculatedUnitPrice = product.basePrice * selectedSize.priceMultiplier;
  const hasDiscount = product.discountPercentage && product.discountPercentage > 0;
  const finalPrice = hasDiscount
    ? calculatedUnitPrice * (1 - product.discountPercentage! / 100)
    : calculatedUnitPrice;

  const isLiked = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);

  // Dynamic stock badge determination
  const totalStock = product.totalStock ?? 8;
  let stockBadge = null;
  if (totalStock > 5) {
    stockBadge = (
      <span className="bg-emerald-700 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 border border-emerald-500/30">
        <Check className="w-3 h-3" /> {language === 'ar' ? `متوفر بالمخزن (${totalStock})` : `In Stock (${totalStock})`}
      </span>
    );
  } else if (totalStock > 0) {
    stockBadge = (
      <span className="bg-amber-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 border border-amber-400/30 animate-pulse">
        <Zap className="w-3 h-3 text-amber-200" /> {language === 'ar' ? `كمية محدودة (متبقي ${totalStock})` : `Limited (${totalStock} left)`}
      </span>
    );
  } else {
    stockBadge = (
      <span className="bg-stone-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 border border-stone-400/30">
        <Clock className="w-3 h-3" /> {language === 'ar' ? 'يتوفر قريباً' : 'Coming Soon'}
      </span>
    );
  }

  return (
    <div
      className="group bg-white rounded-3xl border border-stone-200/90 border-b-4 border-b-stone-300/80 hover:border-b-amber-600 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col font-sans relative"
    >
      
      {/* CARD TOP: IMAGE & OVERLAY BADGES */}
      <div
        className="relative aspect-[4/3] bg-stone-100 overflow-hidden cursor-pointer group/img"
        onClick={() => setSelectedProductDetail(product)}
      >
        <img
          src={product.images[imageIndex] || product.images[0]}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-out group-hover/img:scale-105"
        />

        {/* Badges: Stock status, Discount, Flash sale */}
        <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10 rtl:left-auto rtl:right-3">
          {stockBadge}

          {hasDiscount && (
            <span className="bg-rose-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
              {product.discountPercentage}% OFF
            </span>
          )}
          {product.isFlashSale && (
            <span className="bg-amber-500 text-stone-950 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Flash Sale
            </span>
          )}
        </div>

        {/* Quick Action Dock (Wishlist, Compare, View in Room, Quick View) */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-10 rtl:right-auto rtl:left-3">
          
          {/* Wishlist Heart Icon Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className={`p-2 rounded-full shadow-md backdrop-blur-md transition-all hover:scale-110 cursor-pointer ${
              isLiked
                ? 'bg-rose-600 text-white ring-2 ring-rose-300'
                : 'bg-white/90 text-stone-700 hover:text-rose-600 hover:bg-white'
            }`}
            title={isLiked ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
          </button>

          {/* Quick View Non-Modal Overlay Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsQuickViewOpen(!isQuickViewOpen);
            }}
            className={`p-2 rounded-full shadow-md backdrop-blur-md transition-all hover:scale-110 cursor-pointer ${
              isQuickViewOpen ? 'bg-stone-900 text-white' : 'bg-white/90 text-stone-700 hover:text-amber-800 hover:bg-white'
            }`}
            title="Quick View Specifications"
          >
            <Eye className="w-4 h-4" />
          </button>

          {/* Compare Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product);
            }}
            className={`p-2 rounded-full shadow-md backdrop-blur-md transition-all hover:scale-110 cursor-pointer ${
              isCompared ? 'bg-amber-700 text-white' : 'bg-white/90 text-stone-700 hover:text-amber-700'
            }`}
            title="Compare Carpets"
          >
            <Grid className="w-4 h-4" />
          </button>

          {/* View in Room Interactive Simulator Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openRoomVisualizer(product);
            }}
            className="p-2 rounded-full bg-amber-500 text-stone-950 shadow-md hover:bg-amber-400 transition-all hover:scale-110 cursor-pointer"
            title="View Carpet in Room Visualizer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Hover Thumbnail Selector Bar */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 p-1 bg-black/40 backdrop-blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((img, idx) => (
              <span
                key={idx}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setImageIndex(idx);
                }}
                className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                  imageIndex === idx ? 'bg-amber-400 w-4' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* CARD CONTENT */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        {/* SKU & Brand Header */}
        <div>
          <div className="flex justify-between items-center text-[11px] text-stone-500 mb-1">
            <span className="font-semibold text-amber-800 uppercase tracking-wider">{product.brand}</span>
            <span className="font-mono text-stone-400">SKU: {product.sku}</span>
          </div>

          <h3
            onClick={() => setSelectedProductDetail(product)}
            className="font-serif font-bold text-stone-900 text-base line-clamp-1 hover:text-amber-700 cursor-pointer transition-colors"
          >
            {translateProductName(product, language)}
          </h3>

          <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
            {translateMaterial(product.specifications.material, language)} • {translateOrigin(product.specifications.origin, language)}
          </p>
        </div>

        {/* Star Rating & Reviews */}
        <div className="flex items-center gap-2 text-xs">
          <div className="flex text-amber-500">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                }`}
              />
            ))}
          </div>
          <span className="font-bold text-stone-800">{product.rating}</span>
          <span className="text-stone-400">({product.reviewCount} {language === 'ar' ? 'تقييم' : 'reviews'})</span>
        </div>

        {/* Size Selection Pills */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[11px]">
            <span className="text-stone-500 font-medium">{language === 'ar' ? 'اختر المقاس:' : 'Select Size:'}</span>
            <span className="text-amber-800 font-mono font-semibold">
              {selectedSize.areaSqFt} {language === 'ar' ? 'قدم مربع' : 'sq ft'}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.map((sz) => (
              <button
                key={sz.id}
                onClick={() => setSelectedSize(sz)}
                className={`text-[10px] px-2 py-1 rounded-md border font-medium transition-all cursor-pointer ${
                  selectedSize.id === sz.id
                    ? 'bg-amber-700 text-white border-amber-700 shadow-xs'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'
                }`}
              >
                {sz.label}
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action Buttons */}
        <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
          
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-stone-900 text-lg">
                {formatPrice(finalPrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-stone-400 line-through">
                  {formatPrice(calculatedUnitPrice)}
                </span>
              )}
            </div>
            <p className="text-[10px] text-stone-400">
              ~{formatPrice(product.pricePerSqFt)} / {language === 'ar' ? 'قدم2' : 'sq ft'}
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Wishlist Heart Button */}
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isLiked
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
              title={isLiked ? 'In Wishlist' : 'Add to Wishlist'}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-600' : ''}`} />
            </button>

            {/* WhatsApp Inquiry */}
            <a
              href={whatsappMessageBuilder(product, selectedSize.label)}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors"
              title={language === 'ar' ? 'استفسر عبر الواتساب' : 'Ask on WhatsApp'}
            >
              <MessageCircle className="w-4 h-4" />
            </a>

            {/* Small 'Cart' Button */}
            <button
              onClick={() => addToCart(product, selectedSize)}
              className="px-2.5 py-1.5 bg-stone-900 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              title={language === 'ar' ? 'إضافة للسلة' : 'Add to Cart'}
            >
              <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'ar' ? 'السلة' : 'Cart'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* NON-MODAL QUICK VIEW OVERLAY */}
      {isQuickViewOpen && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute inset-0 z-30 bg-white/95 backdrop-blur-md p-4 flex flex-col justify-between border-2 border-amber-500 rounded-3xl shadow-2xl animate-fadeIn"
        >
          <div className="flex justify-between items-start border-b border-stone-200 pb-2">
            <div>
              <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest">{product.category}</span>
              <h4 className="font-serif font-bold text-stone-900 text-sm line-clamp-1">{translateProductName(product, language)}</h4>
            </div>
            <button
              onClick={() => setIsQuickViewOpen(false)}
              className="p-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2 text-xs py-2 overflow-y-auto max-h-52 font-medium text-stone-700">
            <div className="flex justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
              <span className="text-stone-500">{language === 'ar' ? 'المادة:' : 'Material:'}</span>
              <strong className="text-stone-900">{translateMaterial(product.specifications.material, language)}</strong>
            </div>
            <div className="flex justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
              <span className="text-stone-500">{language === 'ar' ? 'البلد الأصلي:' : 'Origin:'}</span>
              <strong className="text-stone-900">{translateOrigin(product.specifications.origin, language)}</strong>
            </div>
            <div className="flex justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
              <span className="text-stone-500">{language === 'ar' ? 'طريقة الحياكة:' : 'Weaving:'}</span>
              <strong className="text-stone-900">{translateWeavingMethod(product.specifications.weavingMethod, language)}</strong>
            </div>
            <div className="flex justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
              <span className="text-stone-500">{language === 'ar' ? 'كثافة العقد:' : 'Knot Count:'}</span>
              <strong className="text-stone-900">{product.specifications.knotDensityPerSqIn || 120} KPSI</strong>
            </div>
            <div className="flex justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
              <span className="text-stone-500">{language === 'ar' ? 'حالة المخزون:' : 'Inventory Status:'}</span>
              <span className="text-emerald-700 font-bold">
                {totalStock > 0
                  ? (language === 'ar' ? `متوفر بالمخزن (${totalStock} قطعة)` : `In Stock (${totalStock} units)`)
                  : (language === 'ar' ? 'يتوفر قريباً' : 'Coming Soon')}
              </span>
            </div>
          </div>

          <div className="pt-2 border-t border-stone-200 space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-serif font-bold text-amber-900 text-base">{formatPrice(finalPrice)}</span>
              <button
                onClick={() => {
                  setSelectedProductDetail(product);
                  setIsQuickViewOpen(false);
                }}
                className="text-[11px] font-bold text-amber-800 hover:underline flex items-center gap-0.5"
              >
                <span>{language === 'ar' ? 'صفحة تفاصيل المنتج' : 'Full Product Page'}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(product, selectedSize);
                setIsQuickViewOpen(false);
              }}
              className="w-full py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-amber-300" />
              <span>{language === 'ar' ? `إضافة سريعة للسلة (${selectedSize.label})` : `Quick Add to Bag (${selectedSize.label})`}</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
