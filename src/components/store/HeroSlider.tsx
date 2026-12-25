import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Ruler, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAdmin } from '../../context/AdminContext';
import { t } from '../../utils/translations';

export const HeroSlider: React.FC = () => {
  const { setIsCustomQuoteModalOpen, setFilterState, setActiveView, setSelectedProductDetail, language } = useStore();
  const adminCtx = useAdmin();

  const [currentSlide, setCurrentSlide] = useState(0);

  const defaultSlides = [
    {
      id: 's1',
      title: language === 'ar' ? 'مجموعة الصوف والغزني والسجاد الطبيعي الفاخر' : 'Imperial Tabriz & Ghazni Wool Collection',
      subtitle: language === 'ar' ? 'سجاد تحف ومشغول يدوياً للمنازل والقصور الفاخرة' : 'HAND-KNOTTED LUXURY CARPETS FOR ELEGANT HOMES',
      desc: language === 'ar' ? 'اكتشف تحف السجاد الإيراني والحرير الطبيعي المغزول يدوياً من أمهر المنسوجين.' : 'Discover hand-knotted silk and high-altitude wool masterworks crafted by heritage artisans.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      badge: language === 'ar' ? 'التراث الإيراني الفاخر' : 'Royal Persian Heritage',
      categoryTarget: 'Persian Carpets'
    },
    {
      id: 's2',
      title: language === 'ar' ? 'سجاد الأناضول والحرير التركي الكلاسيكي' : 'Vintage Anatolian & Turkish Silk Weaves',
      subtitle: language === 'ar' ? 'أصالة الماضي تلتقي مع الديكور العصري الأنيق' : 'HISTORIC PATINA MEETS CONTEMPORARY INTERIORS',
      desc: language === 'ar' ? 'مغسول بمياه عيون معدنية طبيعية لإضفاء ملمس ناعم وطابع ملكي دافئ.' : 'Washed with natural mineral springs for timeless character and supreme underfoot texture.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
      badge: language === 'ar' ? 'التشكيلة العثمانية التركية' : 'Turkish Ottoman Collection',
      categoryTarget: 'Turkish Carpets'
    },
    {
      id: 's3',
      title: language === 'ar' ? 'تفصيل سجاد الصوف حسب مقاسات الغرف والمساحات' : 'Custom Fitted & Wall-to-Wall Wool Carpeting',
      subtitle: language === 'ar' ? 'حساب دقيق لسعر القدم المربع والمتر المربع لكل غرفة' : 'CALCULATE EXACT SQ FT / SQ M PRICES FOR ANY ROOM',
      desc: language === 'ar' ? 'أدخل الطول والعرض للغرفة واحصل على السعر والتصنيع المباشر.' : 'Enter custom length & width to receive instant pricing and custom loom production.',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
      badge: language === 'ar' ? 'خدمة المقاسات المخصصة والمشاريع' : 'Custom Sizing & B2B Service',
      isCustomSlide: true
    }
  ];

  const activeAdminSlides = adminCtx?.siteSettings?.heroSlides?.filter((s) => s.isActive !== false);

  const slides = activeAdminSlides && activeAdminSlides.length > 0
    ? activeAdminSlides
    : defaultSlides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative bg-stone-100 text-stone-900 overflow-hidden font-sans border-b border-stone-200">
      {/* Slide Image / Video Background - FULL CLEAR OPACITY WITH SMOOTH ZOOM-IN ANIMATION */}
      <div className="relative h-[480px] sm:h-[560px] lg:h-[620px] transition-all duration-700 ease-in-out overflow-hidden">
        {slides.map((slide, idx) => {
          const isActive = idx === currentSlide;
          const isVideo = slide.mediaType === 'video' || !!slide.videoUrl;

          return (
            <div
              key={slide.id || idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
              }`}
            >
              {isVideo && slide.videoUrl ? (
                <video
                  src={slide.videoUrl}
                  poster={slide.image}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`w-full h-full object-cover object-center ${
                    isActive ? 'animate-zoom-in-slide' : 'scale-100'
                  }`}
                />
              ) : (
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className={`w-full h-full object-cover object-center ${
                    isActive ? 'animate-zoom-in-slide' : 'scale-100'
                  }`}
                />
              )}
              {/* Subtle gradient shadow on edges only for text readability while leaving image/video clear */}
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/70 via-stone-950/30 to-transparent rtl:bg-gradient-to-l pointer-events-none" />
            </div>
          );
        })}

        {/* Content Container - Compact Glass Card with Low White Opacity */}
        <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center z-10">
          <div className="max-w-lg space-y-3 bg-white/80 sm:bg-white/75 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/60 shadow-xl text-stone-900">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/90 text-amber-900 border border-amber-300/60 text-[10px] sm:text-xs font-bold tracking-wider uppercase shadow-2xs">
              <Sparkles className="w-3 h-3 text-amber-700" />
              <span>{slides[currentSlide].badge}</span>
            </div>

            <p className="text-[10px] sm:text-xs font-extrabold tracking-widest text-amber-900 uppercase">
              {slides[currentSlide].subtitle}
            </p>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-extrabold text-stone-900 leading-tight">
              {slides[currentSlide].title}
            </h1>

            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-medium line-clamp-2">
              {slides[currentSlide].desc}
            </p>

            <div className="pt-1 flex flex-wrap gap-2.5 items-center">
              {slides[currentSlide].isCustomSlide ? (
                <button
                  onClick={() => setIsCustomQuoteModalOpen(true)}
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'احسب سعر المقاس المخصص' : 'Calculate Custom Size'}</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    setActiveView('storefront');
                    setSelectedProductDetail(null);
                    setFilterState((prev) => ({ ...prev, category: slides[currentSlide].categoryTarget || 'All', subcategory: 'All', searchQuery: '' }));
                    setTimeout(() => {
                      const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
                >
                  <span>{language === 'ar' ? 'استكشف التشكيلة' : 'Explore Collection'}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              )}

              <button
                onClick={() => setIsCustomQuoteModalOpen(true)}
                className="px-4 py-2.5 bg-white/80 hover:bg-white text-stone-900 border border-stone-300/80 rounded-xl text-xs font-bold shadow-2xs transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'عروض المشاريع والفنادق' : 'Project & Hotel Quotes'}
              </button>
            </div>
          </div>
        </div>

        {/* Slide Indicators & Navigation Arrows */}
        <div className="absolute bottom-6 right-6 flex items-center gap-3 z-20 rtl:right-auto rtl:left-6">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            className="p-2.5 rounded-full bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 shadow-sm transition-colors"
          >
            <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          </button>
          <div className="flex gap-1.5">
            {slides.map((_, idx) => (
              <span
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full cursor-pointer transition-all ${
                  currentSlide === idx ? 'w-8 bg-amber-600' : 'w-2 bg-stone-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="p-2.5 rounded-full bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 shadow-sm transition-colors"
          >
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </div>

      {/* VALUE PROPOSITION BAR */}
      <div className="bg-amber-50/60 border-t border-stone-200 py-4 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
              <Award className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="font-bold text-stone-900">{language === 'ar' ? 'سجاد يدوي 100% مضمون' : '100% Guaranteed Handmade'}</p>
              <p className="text-stone-600 text-[11px]">{language === 'ar' ? 'شهادة أصالة معتمدة لكل قطعة' : 'Certificates of Authenticity Included'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
              <Ruler className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="font-bold text-stone-900">{language === 'ar' ? 'مقاسات وتفصيل خاص' : 'Custom Dimensions & Cutouts'}</p>
              <p className="text-stone-600 text-[11px]">{language === 'ar' ? 'حساب دقيق بسعر القدم المربع' : 'Exact Sq Ft / Sq M Price Formula'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
              <Truck className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="font-bold text-stone-900">{language === 'ar' ? 'توصيل فاخر مع التركيب' : 'White-Glove Delivery'}</p>
              <p className="text-stone-600 text-[11px]">{language === 'ar' ? 'توصيل مجاني بالإمارات أعلى من 2000 درهم' : 'Free Shipping in UAE over AED 2,000'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-200">
              <ShieldCheck className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="font-bold text-stone-900">{language === 'ar' ? 'تجربة 14 يوماً في المنزل' : '14-Day In-Home Trial'}</p>
              <p className="text-stone-600 text-[11px]">{language === 'ar' ? 'سياسة استبدال وإرجاع سهلة' : 'Free returns & exchange policy'}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
