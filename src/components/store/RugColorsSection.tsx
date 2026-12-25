import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { RugColorCategory, ColorGuideCollection } from '../../types';
import { Palette, ArrowRight } from 'lucide-react';
import { translateColorGuideTitle, translateColorGuideDesc, translateRugColorTitle } from '../../utils/translations';

export const RugColorsSection: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { setFilterState, setActiveView, setSelectedProductDetail, language } = useStore();

  const colorGuides = (siteSettings?.colorGuides || []).filter((cg) => cg.isActive !== false);
  const rugColors = (siteSettings?.rugColors || []).filter((c) => c.isActive !== false);

  if (!colorGuides.length && !rugColors.length) return null;

  const handleSelectColor = (colorFilterValue: string) => {
    setActiveView('storefront');
    setSelectedProductDetail(null);
    setFilterState((prev) => ({ ...prev, selectedColor: colorFilterValue }));
    setTimeout(() => {
      const el = document.getElementById('catalog-results') || document.getElementById('all-products');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };


  return (
    <section className="my-14 space-y-8 font-sans">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-flex items-center gap-1">
          <Palette className="w-3.5 h-3.5 text-amber-700" />
          {language === 'ar' ? 'جماليات الألوان والمجموعات المختارة' : 'Color Aesthetics & Curated Palettes'}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          {language === 'ar' ? 'الألوان المثالية للسجاد والمفارش' : 'Perfect Colors for Carpets & Rugs'}
        </h2>
        <p className="text-xs text-stone-500 font-medium">
          {language === 'ar'
            ? 'تصفية تحف السجاد المشغولة يدوياً حسب درجات الألوان والتصاميم الداخلية'
            : 'Filter handcrafted carpet masterpieces by primary interior color schemes and lifestyle guides'}
        </p>
      </div>

      {/* 1. CURATED LIFESTYLE COLOR GUIDE COLLECTIONS */}
      {colorGuides.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {colorGuides.map((guide: ColorGuideCollection) => (
            <div
              key={guide.id}
              onClick={() => handleSelectColor(guide.colorFilterValue)}
              className="bg-white rounded-3xl border border-stone-200 shadow-xs hover:shadow-xl hover:border-amber-500 transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="relative h-52 bg-stone-100 overflow-hidden">
                  <img
                    src={guide.imageUrl}
                    alt={guide.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  {/* Swatch Overlay Badge */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md p-1.5 rounded-2xl shadow-md border border-stone-200 flex items-center gap-2">
                    <div
                      className="w-5 h-5 rounded-full border border-stone-300 shadow-xs"
                      style={{ backgroundColor: guide.primaryHex }}
                    />
                    {guide.secondaryHex && (
                      <div
                        className="w-5 h-5 rounded-full border border-stone-300 shadow-xs -ml-3"
                        style={{ backgroundColor: guide.secondaryHex }}
                      />
                    )}
                  </div>
                </div>

                <div className="p-6 space-y-2">
                  <h3 className="font-serif font-bold text-stone-900 text-lg group-hover:text-amber-800 transition-colors">
                    {translateColorGuideTitle(guide.title, language)}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {translateColorGuideDesc(guide.description, language)}
                  </p>

                  {guide.featuredTags && guide.featuredTags.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1">
                      {guide.featuredTags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md font-mono">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-bold text-amber-900 group-hover:text-amber-700 border-t border-stone-100/80">
                <span>{language === 'ar' ? 'استكشف مجموعة الألوان' : 'Explore Color Collection'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. SWATCHES GRID */}
      {rugColors.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-stone-200/80">
          <p className="text-center text-xs font-bold text-stone-400 uppercase tracking-widest">
            {language === 'ar' ? 'تصفية حسب الألوان الفردية' : 'Individual Palette Color Filters'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {rugColors.map((colorItem: RugColorCategory) => (
              <div
                key={colorItem.id}
                onClick={() => handleSelectColor(colorItem.colorFilterValue)}
                className="bg-white/80 backdrop-blur-xs hover:bg-white rounded-2xl p-4 border border-stone-200/80 hover:border-amber-600/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center space-y-3 cursor-pointer group hover:-translate-y-1"
              >
                {/* Color Swatch Circle */}
                <div className="w-14 h-14 rounded-full shadow-md border-2 border-stone-200/90 overflow-hidden relative transition-transform group-hover:scale-110">
                  {colorItem.isSplit && colorItem.secondaryHex ? (
                    <div
                      className="w-full h-full"
                      style={{
                        background: `linear-gradient(135deg, ${colorItem.primaryHex} 0%, ${colorItem.primaryHex} 50%, ${colorItem.secondaryHex} 50%, ${colorItem.secondaryHex} 100%)`
                      }}
                    />
                  ) : (
                    <div
                      className="w-full h-full"
                      style={{ backgroundColor: colorItem.primaryHex }}
                    />
                  )}
                </div>

                <span className="font-medium text-xs text-stone-800 group-hover:text-amber-800 transition-colors text-center">
                  {translateRugColorTitle(colorItem.title, language)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};


