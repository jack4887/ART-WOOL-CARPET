import React from 'react';
import { Star, CheckCircle2, MapPin } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const GoogleReviewsSection: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { language } = useStore();
  const googleReviews = siteSettings?.googleReviews || [];

  if (!googleReviews.length) return null;

  return (
    <section className="my-16 space-y-8 font-sans">
      
      {/* HEADER WITH GOOGLE RATING BANNER */}
      <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-800 flex flex-wrap justify-between items-center gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            {/* Google G Logo Badge */}
            <span className="bg-white text-stone-900 font-extrabold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow-xs">
              <span className="text-blue-600 font-black">G</span>
              <span className="text-red-500 font-black">o</span>
              <span className="text-yellow-500 font-black">o</span>
              <span className="text-blue-600 font-black">g</span>
              <span className="text-green-500 font-black">l</span>
              <span className="text-red-500 font-black">e</span>
              <span className="text-stone-700 font-bold ml-1">{language === 'ar' ? 'تقييمات' : 'Reviews'}</span>
            </span>
            <span className="text-[11px] bg-amber-500/20 text-amber-300 font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
              {language === 'ar' ? 'تقييمات عملاء معتمدة 5.0 نجوم' : 'Verified 5.0 Star Customer Ratings'}
            </span>
          </div>

          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-wide">
            {language === 'ar'
              ? 'ثقة أصحاب الفلل الفاخرة ومصممي الديكور في الإمارات'
              : 'Trusted by Royal Residences & Interior Designers'}
          </h2>
          <p className="text-xs text-stone-300 leading-relaxed">
            {language === 'ar'
              ? 'اقرأ تقييمات العملاء الحقيقية الموثقة مباشرة من خرائط جوجل ومعرضنا في دبي.'
              : 'Read real customer reviews verified directly from Google Maps and our Dubai showroom white-glove installations.'}
          </p>
        </div>

        {/* OVERALL RATING BOX */}
        <div className="bg-stone-800/80 backdrop-blur-md p-4 rounded-2xl border border-stone-700 flex items-center gap-4 text-center">
          <div className="space-y-0.5">
            <span className="font-serif text-3xl font-black text-amber-400">4.9</span>
            <span className="text-[10px] text-stone-400 block font-mono">
              {language === 'ar' ? 'من 5.0' : 'OUT OF 5.0'}
            </span>
          </div>
          <div className="space-y-1 text-left rtl:text-right">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs font-bold text-stone-200">
              {language === 'ar' ? 'بناءً على أكثر من 480 تقييم في جوجل' : 'Based on 480+ Google Reviews'}
            </p>
          </div>
        </div>
      </div>

      {/* REVIEWS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {googleReviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-xs hover:shadow-lg transition-all duration-300 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.authorPhoto}
                    alt={rev.authorName}
                    className="w-10 h-10 rounded-full object-cover border border-stone-200 shadow-xs"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-stone-900 text-sm leading-tight">
                      {rev.authorName}
                    </h4>
                    <span className="text-[11px] text-stone-400 flex items-center gap-1 font-medium">
                      <MapPin className="w-3 h-3 text-amber-700" /> {rev.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* STAR RATING & VERIFIED BADGE */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-stone-100">
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {rev.verifiedPurchase && (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                    {language === 'ar' ? 'مشتري معتمد' : 'Verified Buyer'}
                  </span>
                )}
              </div>

              <p className="text-xs text-stone-600 leading-relaxed italic">
                "{rev.text}"
              </p>
            </div>

            <div className="text-[10px] font-mono text-stone-400 pt-3 border-t border-stone-100 flex justify-between items-center">
              <span>{language === 'ar' ? 'تقييم موثق من جوجل' : 'Google Verified Review'}</span>
              <span>{rev.relativeTime}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

