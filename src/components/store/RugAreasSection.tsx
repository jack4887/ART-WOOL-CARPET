import React from 'react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { RugAreaCategory } from '../../types';
import {
  translateRugAreaTitle,
  translateRoomAreaTitle,
  translateRoomAreaDesc,
  translateRoomAreaAdvice,
  translateBadge
} from '../../utils/translations';

export const RugAreasSection: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { setFilterState, setActiveView, setSelectedProductDetail, language } = useStore();

  const roomAreaCategories = (siteSettings?.roomAreaCategories || []).filter((r) => r.isActive !== false);
  const rugAreas = (siteSettings?.rugAreas || []).filter((a) => a.isActive !== false);

  if (!roomAreaCategories.length && !rugAreas.length) return null;

  const handleSelectArea = (sizeFilterValue: string) => {
    setActiveView('storefront');
    setSelectedProductDetail(null);
    setFilterState((prev) => ({ ...prev, selectedSize: sizeFilterValue }));
    setTimeout(() => {
      const el = document.getElementById('catalog-results') || document.getElementById('all-products');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };



  const renderSvgDiagram = (type: string) => {
    switch (type) {
      case 'runner':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Hallway walls / furniture outline */}
            <path d="M15 15 H105 V35 H95 V80 H25 V35 H15 Z" fill="#FBF9F5" />
            <rect x="20" y="35" width="80" height="20" rx="3" fill="#6B7280" opacity="0.3" stroke="#292524" />
            {/* Runner carpet fill */}
            <rect x="25" y="40" width="70" height="10" rx="2" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
          </svg>
        );
      case '2x3':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Bed + Nightstand */}
            <rect x="25" y="15" width="45" height="55" rx="3" fill="#F3F4F6" />
            <path d="M25 15 H70 V30 H25 Z" fill="#E5E7EB" />
            <rect x="75" y="15" width="18" height="18" rx="2" fill="#E5E7EB" />
            {/* 2x3 rug next to bed */}
            <rect x="75" y="38" width="22" height="32" rx="2" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
          </svg>
        );
      case '3x5':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Armchair */}
            <rect x="42" y="15" width="36" height="28" rx="4" fill="#F3F4F6" />
            {/* Rug under front legs */}
            <rect x="35" y="32" width="50" height="38" rx="3" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Small table */}
            <circle cx="60" cy="51" r="9" fill="#F3F4F6" />
          </svg>
        );
      case '4x6':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* 2-Seater Sofa */}
            <rect x="25" y="15" width="70" height="24" rx="4" fill="#F3F4F6" />
            {/* Rug */}
            <rect x="25" y="32" width="70" height="42" rx="3" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Side table */}
            <circle cx="102" cy="27" r="7" fill="#F3F4F6" />
          </svg>
        );
      case '5x7':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Sofa */}
            <rect x="35" y="12" width="50" height="22" rx="4" fill="#F3F4F6" />
            {/* Rug */}
            <rect x="22" y="28" width="76" height="46" rx="3" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Oval coffee table */}
            <ellipse cx="60" cy="51" rx="16" ry="10" fill="#F3F4F6" />
          </svg>
        );
      case '6x9':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Sofa top */}
            <rect x="35" y="10" width="50" height="20" rx="3" fill="#F3F4F6" />
            {/* Side chairs */}
            <rect x="10" y="32" width="16" height="26" rx="3" fill="#F3F4F6" />
            <rect x="94" y="32" width="16" height="26" rx="3" fill="#F3F4F6" />
            {/* Rug */}
            <rect x="18" y="22" width="84" height="52" rx="3" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Round coffee table */}
            <circle cx="60" cy="48" r="11" fill="#F3F4F6" />
          </svg>
        );
      case '8x10':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Large living room layout */}
            <rect x="25" y="12" width="70" height="20" rx="3" fill="#F3F4F6" />
            <rect x="10" y="35" width="16" height="24" rx="3" fill="#F3F4F6" />
            {/* Rug under front legs */}
            <rect x="18" y="24" width="84" height="56" rx="3" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Rectangular table */}
            <rect x="42" y="44" width="36" height="18" rx="2" fill="#F3F4F6" />
          </svg>
        );
      case '9x12':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Full living room rug */}
            <rect x="14" y="18" width="92" height="60" rx="4" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Sectional furniture inside */}
            <path d="M22 24 H98 V40 H80 V68 H22 Z" fill="#F3F4F6" stroke="#292524" strokeWidth="1.5" />
            <rect x="45" y="45" width="28" height="16" rx="2" fill="#FFFFFF" />
          </svg>
        );
      case '10x14':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Grand room rug */}
            <rect x="10" y="14" width="100" height="66" rx="4" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            <path d="M18 20 H102 V38 H86 V72 H18 Z" fill="#F3F4F6" stroke="#292524" strokeWidth="1.5" />
            <circle cx="52" cy="50" r="10" fill="#FFFFFF" />
          </svg>
        );
      case 'round':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Round rug */}
            <circle cx="60" cy="45" r="32" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
            {/* Chairs around round rug */}
            <circle cx="60" cy="28" r="8" fill="#F3F4F6" />
            <circle cx="60" cy="62" r="8" fill="#F3F4F6" />
          </svg>
        );
      case 'bath':
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Bathtub */}
            <rect x="20" y="15" width="80" height="30" rx="15" fill="#F3F4F6" />
            {/* Oval bath mat */}
            <rect x="35" y="52" width="50" height="24" rx="12" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
          </svg>
        );
      case 'doormat':
      default:
        return (
          <svg className="w-20 h-16" viewBox="0 0 120 90" fill="none" stroke="#292524" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {/* Door threshold */}
            <rect x="15" y="15" width="90" height="15" fill="#E5E7EB" />
            {/* Doormat */}
            <rect x="30" y="32" width="60" height="38" rx="2" fill="#556B2F" opacity="0.8" stroke="#292524" strokeWidth="1.5" />
          </svg>
        );
    }
  };

  return (
    <section className="my-12 space-y-8 font-sans">
      <div className="text-center space-y-2 max-w-xl mx-auto">
        <span className="px-3 py-1 bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full inline-block">
          {language === 'ar' ? 'معمارية الغرف والمساحات' : 'Living Space Sizing Guide'}
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          {language === 'ar' ? 'السجاد المثالي لكل مساحة وغرفة' : 'Perfect Rugs For Each Area'}
        </h2>
        <p className="text-xs text-stone-500 font-medium">
          {language === 'ar'
            ? 'اكتشف السجاد المشغول يدوياً والصوف الفاخر المصمم خصيصاً لأرجاء قصورك وغرفك'
            : 'Select room categories or standard dimension guides to explore hand-knotted sizes tailored to your space'}
        </p>
      </div>

      {/* 1. ROOM AREA CATEGORIES WITH UPLOADED LIFESTYLE IMAGES */}
      {roomAreaCategories.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {roomAreaCategories.map((item) => (
            <div
              key={item.id}
              onClick={() => handleSelectArea(item.sizeFilterValue)}
              className="bg-white rounded-3xl border border-stone-200 shadow-xs hover:shadow-xl hover:border-amber-500 transition-all duration-300 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative h-48 bg-stone-100 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  {item.badge && (
                    <span className="absolute top-3 left-3 bg-stone-900/90 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow">
                      {translateBadge(item.badge, language)}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 bg-amber-800/90 text-white font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-lg shadow">
                    {item.recommendedSize}
                  </span>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif font-bold text-stone-900 text-lg group-hover:text-amber-800 transition-colors">
                    {translateRoomAreaTitle(item.title, language)}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                    {translateRoomAreaDesc(item.description, language)}
                  </p>
                  {item.layoutAdvice && (
                    <p className="text-[11px] font-mono text-amber-800 bg-amber-50 p-2 rounded-xl border border-amber-200/60 mt-2">
                      💡 {translateRoomAreaAdvice(item.layoutAdvice, language)}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center justify-between text-xs font-bold text-amber-900 group-hover:text-amber-700 border-t border-stone-100/80">
                <span>{language === 'ar' ? 'عرض السجاد الموصى به' : 'View Recommended Rugs'}</span>
                <span>{language === 'ar' ? '←' : '→'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 2. SVG ROOM SIZE DIAGRAMS GRID */}
      {rugAreas.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-stone-200/80">
          <p className="text-center text-xs font-bold text-stone-400 uppercase tracking-widest">
            {language === 'ar' ? 'المقاسات القياسية ورسومات المخططات' : 'Standard Room Dimensions & Layout Diagrams'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {rugAreas.map((area: RugAreaCategory) => (
              <div
                key={area.id}
                onClick={() => handleSelectArea(area.sizeFilterValue)}
                className="bg-white/80 backdrop-blur-xs hover:bg-white rounded-2xl p-4 border border-stone-200/80 hover:border-amber-600/80 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center space-y-3 cursor-pointer group hover:-translate-y-1"
              >
                <div className="p-2 transition-transform group-hover:scale-105">
                  {renderSvgDiagram(area.svgType)}
                </div>
                <span className="font-medium text-xs text-stone-800 group-hover:text-amber-800 transition-colors text-center">
                  {translateRugAreaTitle(area.title, language)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
