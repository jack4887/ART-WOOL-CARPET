import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Award, Sparkles, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const TrustAndGuarantee: React.FC = () => {
  const { language } = useStore();

  const isAr = language === 'ar';

  return (
    <div className="bg-gradient-to-br from-amber-50/80 via-white to-stone-50 rounded-3xl border border-amber-200/80 p-6 sm:p-8 shadow-sm space-y-6 font-sans">
      
      {/* HEADER TITLE */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/60 pb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-amber-800 text-amber-100 rounded-xl shadow-xs">
            <ShieldCheck className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h3 className="font-serif font-bold text-stone-900 text-lg sm:text-xl">
              {isAr ? 'ضمانات الجودة والموثوقية الملكية' : 'Art Wool Trust & Peace of Mind Guarantee'}
            </h3>
            <p className="text-xs text-stone-500">
              {isAr ? 'تسوق بثقة تامة مع كافة ضمانات الأصالة والشحن المجاني' : 'Backing every luxury carpet with lifetime artisan authenticity & risk-free trial'}
            </p>
          </div>
        </div>

        <span className="bg-amber-100 text-amber-900 border border-amber-300 font-extrabold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-700" /> 100% Certified Assurance
        </span>
      </div>

      {/* 3 CORE GUARANTEE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* 1. FREE SHIPPING */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs hover:border-amber-400 transition-all space-y-3 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-900 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs">
            <Truck className="w-6 h-6 text-amber-800" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif font-bold text-stone-900 text-base">
              {isAr ? 'شحن وتوصيل مجاني' : 'Free Express Shipping'}
            </h4>
            <p className="text-stone-600 text-xs leading-relaxed">
              {isAr
                ? 'توصيل مجاني ومؤمن بالكامل حتى باب الفيلا أو الشقة خلال 24-48 ساعة في الإمارات والخليج.'
                : 'Complimentary insured white-glove delivery directly to your door within 24–48 hours across Dubai, Abu Dhabi, & the GCC.'}
            </p>
          </div>
          <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'تأمين كامل ضد أضرار النقل' : 'Fully Insured Transit'}</span>
          </div>
        </div>

        {/* 2. LIFETIME AUTHENTICITY GUARANTEE */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs hover:border-amber-400 transition-all space-y-3 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-900 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs">
            <Award className="w-6 h-6 text-amber-800" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif font-bold text-stone-900 text-base">
              {isAr ? 'ضمان أصالة مدى الحياة' : 'Lifetime Authenticity Guarantee'}
            </h4>
            <p className="text-stone-600 text-xs leading-relaxed">
              {isAr
                ? 'شهادة أصالة مختومة وموقعة من نقابة النساجين تثبت جودة العقد والصوف والحرير الطبيعي.'
                : 'Every carpet comes with a hand-signed Certificate of Authenticity confirming knot-density, wool purity, and village weaver guild origin.'}
            </p>
          </div>
          <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-bold text-amber-800">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'شهادة أصالة معتمدة' : 'Official Sealed Certificate'}</span>
          </div>
        </div>

        {/* 3. EASY 30-DAY RETURNS */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200/90 shadow-2xs hover:border-amber-400 transition-all space-y-3 group">
          <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-900 flex items-center justify-center group-hover:scale-110 transition-transform shadow-2xs">
            <RotateCcw className="w-6 h-6 text-amber-800" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif font-bold text-stone-900 text-base">
              {isAr ? 'إرجاع سهل خلال 30 يوماً' : 'Easy 30-Day Returns'}
            </h4>
            <p className="text-stone-600 text-xs leading-relaxed">
              {isAr
                ? 'غير راضٍ عن النتيجة؟ استرجع كامل المبلغ أو استبدل السجادة بسهولة مع خدمة الاستلام المجاني.'
                : 'If the carpet does not align with your room decor, return or exchange it within 30 days for a full refund with free courier pickup.'}
            </p>
          </div>
          <div className="pt-2 border-t border-stone-100 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isAr ? 'استرداد نقدي 100%' : '100% Risk-Free Money Back'}</span>
          </div>
        </div>

      </div>
    </div>
  );
};
