import React, { useEffect } from 'react';
import { Award, ShieldCheck, Sparkles, MapPin, Phone, Users, CheckCircle2, ArrowLeft, Home, Building2, Truck, Clock } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const AboutUsPage: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { setActivePageView, resetFilters, language } = useStore();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToHome = () => {
    setActivePageView('home');
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-50 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-stone-900 animate-fadeIn">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* TOP NAVIGATION BREADCRUMB */}
        <div className="flex justify-between items-center border-b border-stone-200 pb-4 text-xs">
          <div className="flex items-center gap-2 text-stone-500 font-medium">
            <button onClick={handleBackToHome} className="hover:text-amber-800 font-bold transition-colors cursor-pointer flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span>/</span>
            <span className="text-stone-900 font-bold">{language === 'ar' ? 'من نحن' : 'About Us'}</span>
          </div>

          <button
            onClick={handleBackToHome}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-700 rtl:rotate-180" />
            <span>{language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>
        </div>

        {/* HERO BANNER SECTION */}
        <div className="relative bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden border border-amber-800/30">
          <div className="relative z-10 space-y-4 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs uppercase tracking-wider rounded-full">
              <Sparkles className="w-4 h-4 text-amber-400" /> Heritage & Master Craftsmanship
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              {language === 'ar' ? 'فن السجاد الفاخر والتراث الملكي' : 'About Art Wool Carpet'}
            </h1>
            <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
              {siteSettings?.storeTitle || 'Art Wool Carpet — Migdigit IT Solution'} • Direct Artisanal Looms & Dubai Main Showroom
            </p>
          </div>
        </div>

        {/* STATS HIGHLIGHTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <span className="font-mono text-3xl font-black text-amber-900 block">100%</span>
            <h3 className="font-bold text-stone-900 text-sm">New Zealand & Ghazni Wool</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Pure organic fleece hand-spun into high knot-density yarns for decades of resilience.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <span className="font-mono text-3xl font-black text-amber-900 block">500+</span>
            <h3 className="font-bold text-stone-900 text-sm">Masterpiece Inventory</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Authentic hand-knotted Persian, Turkish, and Wool carpets ready in Dubai stock.</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-2">
            <span className="font-mono text-3xl font-black text-amber-900 block">480+</span>
            <h3 className="font-bold text-stone-900 text-sm">5-Star Verified Reviews</h3>
            <p className="text-xs text-stone-500 leading-relaxed">Trusted by royal palaces, luxury architects, interior designers, and collectors across the GCC.</p>
          </div>
        </div>

        {/* DETAILED STORY SECTION */}
        <div className="bg-white rounded-3xl border border-stone-200 p-8 shadow-sm space-y-6 text-stone-800 text-sm sm:text-base leading-relaxed">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl font-bold text-stone-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-700" /> Decades of Hand-Knotted Excellence
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Founded with a passion for architectural luxury and textile heritage, Art Wool Carpet brings timeless Persian, Turkish, and Ghazni wool masterpieces directly from artisanal village looms to royal palaces, luxury residences, and interior design firms globally. Every carpet in our collection is hand-selected or custom-loomed to embody authentic elegance, structural density, and natural color vibrancy.
            </p>
          </div>

          <div className="pt-6 border-t border-stone-200 space-y-4">
            <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-amber-700" /> Our Direct Promises & Service Guarantees
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900">Certificate of Authenticity</h4>
                  <p className="text-stone-600 text-xs mt-1">Every hand-knotted carpet includes master weaver signature origin documentation and knot density guarantee.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900">White-Glove In-Home Trial</h4>
                  <p className="text-stone-600 text-xs mt-1">Free in-home trial & positioning across Dubai, Abu Dhabi, and GCC with no obligation to purchase.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900">Bespoke Custom Weaving</h4>
                  <p className="text-stone-600 text-xs mt-1">Custom sizes up to 20×30 feet crafted according to your precise architectural blueprints in 8-12 weeks.</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-900">Lifetime Wash & Organic Care</h4>
                  <p className="text-stone-600 text-xs mt-1">Specialized organic wool carpet hand-washing, fringe restoration, and stain defense treatments.</p>
                </div>
              </div>
            </div>
          </div>

          {/* DUBAI SHOWROOM INFO CARD */}
          <div className="bg-stone-900 text-white p-6 sm:p-8 rounded-3xl space-y-4 flex flex-wrap justify-between items-center gap-6">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-extrabold tracking-widest text-amber-400 bg-amber-950/80 border border-amber-600/40 px-3 py-1 rounded-full">
                Visit Dubai Flagship Store
              </span>
              <h3 className="font-serif text-xl font-bold text-white mt-2">Dubai Silicon Oasis Showroom</h3>
              <p className="text-xs sm:text-sm text-stone-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteSettings?.showroomAddress || 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai'}</span>
              </p>
            </div>
            <a
              href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`}
              className="px-6 py-3 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-2xl text-xs sm:text-sm shadow-lg transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call Hotline: {siteSettings?.hotlinePhone || '055 407 8652'}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
