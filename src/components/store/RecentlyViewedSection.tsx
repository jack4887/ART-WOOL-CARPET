import React, { useRef } from 'react';
import { History, ChevronLeft, ChevronRight, Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { Product } from '../../types';

export const RecentlyViewedSection: React.FC = () => {
  const { recentlyViewedProducts, setSelectedProductDetail, formatPrice, language } = useStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!recentlyViewedProducts || recentlyViewedProducts.length === 0) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-stone-100 to-amber-50/40 border-y border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* SECTION HEADER */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 text-amber-900 rounded-xl border border-amber-300/60 shadow-2xs">
              <History className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                {language === 'ar' ? 'السجاد الذي شاهدته مؤخراً' : 'Recently Viewed Carpets'}
              </h2>
              <p className="text-xs text-stone-600">
                {language === 'ar' ? 'القطع الـ4 الأخيرة التي قمت باستكشاف تفاصيلها' : 'Your last 4 explored luxury carpets'}
              </p>
            </div>
          </div>

          {/* CAROUSEL ARROWS */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              className="p-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-full shadow-2xs transition-all cursor-pointer"
              title="Previous"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-full shadow-2xs transition-all cursor-pointer"
              title="Next"
            >
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-none snap-x snap-mandatory py-2 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {recentlyViewedProducts.map((product: Product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProductDetail(product)}
              className="min-w-[260px] sm:min-w-[280px] max-w-[280px] bg-white rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer flex-shrink-0 snap-start overflow-hidden flex flex-col"
            >
              {/* IMAGE */}
              <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-100">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />

                {/* BADGE */}
                <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/30">
                  {product.category}
                </span>

                <button className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md text-stone-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye className="w-4 h-4 text-amber-800" />
                </button>
              </div>

              {/* DETAILS */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                <div>
                  <div className="text-[11px] font-extrabold text-amber-900 uppercase tracking-wider">
                    {product.specifications.origin} • {product.specifications.material}
                  </div>
                  <h3 className="font-serif text-sm font-bold text-stone-900 line-clamp-1 group-hover:text-amber-800 transition-colors">
                    {product.name}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-stone-100">
                  <div>
                    <span className="text-xs text-stone-500 block">{language === 'ar' ? 'يبدأ من' : 'From'}</span>
                    <span className="font-bold text-sm text-stone-900">{formatPrice(product.basePrice)}</span>
                  </div>

                  <span className="text-xs font-bold text-amber-800 group-hover:translate-x-1 transition-transform flex items-center gap-1 rtl:group-hover:-translate-x-1">
                    {language === 'ar' ? 'عرض' : 'View'} &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
