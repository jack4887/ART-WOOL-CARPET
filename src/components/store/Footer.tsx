import React, { useState } from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Send, CheckCircle2, AlertCircle, BookOpen } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAdmin } from '../../context/AdminContext';
import { useTranslation } from '../../hooks/useTranslation';

export const Footer: React.FC = () => {
  const {
    setFilterState,
    setActiveView,
    setActivePageView,
    setSelectedProductDetail,
    setIsCustomQuoteModalOpen,
    setIsWholesaleModalOpen,
    setIsTrackingModalOpen,
    setIsCareGuideModalOpen,
    language
  } = useStore();
  const { t, translateCategory } = useTranslation();
  const { siteSettings } = useAdmin();

  // Newsletter state
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setStatus('error');
      setErrorMessage(language === 'ar' ? 'يرجى أدخال بريد إلكتروني صحيح' : 'Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    
    // Simulate API submission
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 600);
  };

  return (
    <footer className="bg-stone-100/90 text-stone-800 font-sans border-t border-stone-200/90 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        
        {/* NEWSLETTER BANNER */}
        <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-800/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-start">
            <span className="px-3 py-1 bg-amber-500/20 text-amber-300 text-[10px] font-bold tracking-widest uppercase rounded-full border border-amber-500/30">
              {language === 'ar' ? 'النشرة البريدية الكلاسيكية' : 'VIP Private Newsletter'}
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              {language === 'ar' ? 'احصل على خصم 10% على أول طلب' : 'Subscribe for 10% Off Your First Order'}
            </h3>
            <p className="text-xs text-stone-300 max-w-md">
              {language === 'ar' 
                ? 'انضم لقائمتنا البريدية للحصول على عروض حصرية وكتالوجات السجاد الإيراني الجديد.'
                : 'Receive exclusive invitations, private gallery drop alerts, and rug maintenance guides.'}
            </p>
          </div>

          <div className="w-full md:w-auto min-w-[280px] sm:min-w-[340px]">
            {status === 'success' ? (
              <div className="p-4 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl flex items-center gap-3 text-emerald-200 text-xs animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold">{language === 'ar' ? 'تم الاشتراك بنجاح!' : 'Subscription Successful!'}</div>
                  <div className="text-[11px] text-emerald-300">{language === 'ar' ? 'تفقد بريدك للحصول على كود الخصم.' : 'Check your inbox for your 10% VIP coupon.'}</div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="flex rounded-2xl overflow-hidden border border-amber-700/50 bg-white/10 backdrop-blur-md p-1 focus-within:ring-2 focus-within:ring-amber-500">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني...' : 'Enter your email address...'}
                    className="w-full px-4 py-2.5 bg-transparent text-white placeholder-stone-400 text-xs focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    <span>{status === 'submitting' ? (language === 'ar' ? 'جاري الإرسال...' : 'Sending...') : (language === 'ar' ? 'اشتراك' : 'Subscribe')}</span>
                    <Send className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-red-400 text-[11px] flex items-center gap-1 font-medium pl-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errorMessage}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* BRAND COLUMN */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-white font-serif font-bold text-lg border border-amber-500/40 shadow-xs">
                AW
              </div>
              <div>
                <span className="block font-serif text-xl font-bold tracking-tight text-stone-900">
                  ART WOOL CARPET
                </span>
                <span className="block text-[10px] tracking-widest text-amber-800 font-bold uppercase">
                  Migdigit IT Solution • E-Commerce & ERP
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed max-w-sm">
              {t('brandDescription')}
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs text-amber-900 font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{t('authenticHandmadeGuarantee')}</span>
            </div>
          </div>

          {/* CARPET COLLECTIONS */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider">
              {t('carpetCollections')}
            </h4>
            <ul className="space-y-2 text-stone-600 font-medium">
              {['Persian Carpets', 'Turkish Carpets', 'Wool Carpets', 'Modern Carpets', 'Prayer Carpets', 'Office Carpets', 'Kids Carpets', 'Outdoor Carpets'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => {
                      setActiveView('storefront');
                      setSelectedProductDetail(null);
                      setFilterState((prev) => ({ ...prev, category: cat, subcategory: 'All', searchQuery: '' }));
                      setTimeout(() => {
                        const el = document.getElementById('catalog-results') || document.getElementById('all-products');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }}
                    className="hover:text-amber-800 transition-colors cursor-pointer"
                  >
                    • {translateCategory(cat)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* CUSTOMER & B2B SERVICES */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider">
              {t('b2bCustomerPortal')}
            </h4>
            <ul className="space-y-2 text-stone-600 font-medium">
              <li>
                <button
                  onClick={() => setIsCareGuideModalOpen(true)}
                  className="hover:text-amber-800 text-amber-900 font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-700" />
                  <span>{language === 'ar' ? 'دليل العناية بالسجاد' : 'Carpet Care & Cleaning Guide'}</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePageView('about-us');
                    setSelectedProductDetail(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-800 cursor-pointer font-semibold text-stone-700"
                >
                  • {t('aboutUs')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePageView('contact-us');
                    setSelectedProductDetail(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-800 cursor-pointer font-semibold text-stone-700"
                >
                  • {t('contactUs')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePageView('help-faq');
                    setSelectedProductDetail(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-800 cursor-pointer font-semibold text-stone-700"
                >
                  • {t('helpFaq')}
                </button>
              </li>
              <li>
                <button onClick={() => setIsCustomQuoteModalOpen(true)} className="hover:text-amber-800 cursor-pointer">
                  • {t('customQuoteCalculator')}
                </button>
              </li>
              <li>
                <button onClick={() => setIsWholesaleModalOpen(true)} className="hover:text-amber-800 cursor-pointer">
                  • {t('wholesalePricingLabel')}
                </button>
              </li>
              <li>
                <button onClick={() => setIsTrackingModalOpen(true)} className="hover:text-amber-800 cursor-pointer">
                  • {t('orderTrackingSystem')}
                </button>
              </li>
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-3 text-xs">
            <h4 className="font-serif font-bold text-stone-900 text-sm uppercase tracking-wider">
              {t('showroomContact')}
            </h4>
            <ul className="space-y-2.5 text-stone-600 font-medium">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <span>{siteSettings?.showroomAddress || t('showroomAddressDefault')}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{t('phone')}: {siteSettings?.hotlinePhone || '055 407 8652'}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-700 shrink-0" />
                <span>{siteSettings?.supportEmail || 'info@artwoolcarpet.ae'}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 border-t border-stone-200/80 flex flex-wrap justify-between items-center text-xs text-stone-500 gap-4">
          <p>© 2026 Art Wool Carpet. {t('allRightsReserved')}</p>
          <p className="flex items-center gap-1.5 font-medium text-stone-600">
            {t('preparedBy')} <strong className="text-amber-900 font-bold">Migdigit IT Solution</strong>
          </p>
        </div>

      </div>
    </footer>
  );
};
