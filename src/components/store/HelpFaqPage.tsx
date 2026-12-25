import React, { useState, useEffect } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search, ShieldCheck, Truck, RotateCcw, PhoneCall, ArrowLeft, Home, Sparkles, MessageCircle } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const HelpFaqPage: React.FC = () => {
  const { siteSettings } = useAdmin();
  const { setActivePageView, resetFilters, language } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBackToHome = () => {
    setActivePageView('home');
    resetFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const faqItems = [
    {
      q: 'How does the Free In-Home Trial service work in Dubai & UAE?',
      a: 'We understand that carpet colors can appear different depending on your villa lighting and floor tiles. Our team delivers your selected carpet plus up to 2 alternative matching options directly to your home in Dubai, Abu Dhabi, or Sharjah. You can test them in your room with no purchase obligation.'
    },
    {
      q: 'Are all your Persian and Turkish carpets authentic hand-knotted pieces?',
      a: 'Yes, 100%! Every hand-knotted Persian, Turkish, and Ghazni wool carpet in our inventory comes with an official hand-signed Certificate of Authenticity specifying its weaver guild origin, knot-density per square inch, and wool material grade.'
    },
    {
      q: 'Can I order a custom carpet size for my living room or majlis?',
      a: 'Absolutely. We offer bespoke custom carpet weaving for dimensions up to 20×30 feet. You can choose custom colors, patterns, and pile heights. Production typically takes 8 to 12 weeks from village loom setup to white-glove Dubai delivery.'
    },
    {
      q: 'What is your return policy if I am not satisfied with my purchase?',
      a: 'We offer a hassle-free 30-day return policy. If the carpet does not fit your space perfectly, contact us within 30 days for a full refund or exchange. We arrange free courier pickup from your address.'
    },
    {
      q: 'How should I clean and maintain my 100% Ghazni wool or Mulberry silk carpet?',
      a: 'For weekly care, vacuum gently using suction-only mode without a motorized beater bar. In case of liquid spills, blot immediately with a clean dry cotton cloth. Do not rub. We also provide professional organic hand-washing vouchers.'
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept Cash on Delivery (COD), Visa, Mastercard, Apple Pay, Tabby/Tamara installment plans, and direct bank wire transfers for high-value collector orders.'
    },
    {
      q: 'Do you ship carpets internationally outside the UAE?',
      a: 'Yes, we ship globally via express DHL and FedEx insured air freight to Saudi Arabia, Qatar, Oman, Kuwait, the USA, Europe, and Asia.'
    }
  ];

  const filteredFaqs = faqItems.filter(
    (item) =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-stone-50 py-8 px-4 sm:px-6 lg:px-8 font-sans antialiased text-stone-900 animate-fadeIn">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* TOP BREADCRUMB */}
        <div className="flex justify-between items-center border-b border-stone-200 pb-4 text-xs">
          <div className="flex items-center gap-2 text-stone-500 font-medium">
            <button onClick={handleBackToHome} className="hover:text-amber-800 font-bold transition-colors cursor-pointer flex items-center gap-1">
              <Home className="w-3.5 h-3.5 text-amber-700" />
              <span>{language === 'ar' ? 'الرئيسية' : 'Home'}</span>
            </button>
            <span>/</span>
            <span className="text-stone-900 font-bold">{language === 'ar' ? 'الأسئلة الشائعة والتعليمات' : 'Help & FAQ'}</span>
          </div>

          <button
            onClick={handleBackToHome}
            className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 font-bold rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-700 rtl:rotate-180" />
            <span>{language === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>
        </div>

        {/* HERO BANNER & SEARCH BAR */}
        <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-amber-800/30 text-center space-y-6">
          <div className="space-y-3 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs uppercase tracking-wider rounded-full">
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" /> Customer Support Center
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {language === 'ar' ? 'الأسئلة الشائعة والمساعدة' : 'Frequently Asked Questions'}
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
              Find instant answers regarding our free in-home trial service, carpet care guides, custom sizing, and white-glove UAE shipping.
            </p>
          </div>

          {/* SEARCH INPUT */}
          <div className="max-w-md mx-auto relative">
            <div className="flex items-center bg-white rounded-2xl px-4 py-3 text-stone-900 shadow-md border border-stone-200">
              <Search className="w-5 h-5 text-stone-400 me-2" />
              <input
                type="text"
                placeholder="Search question (e.g. home trial, custom size, wool care)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm outline-none placeholder-stone-400"
              />
            </div>
          </div>
        </div>

        {/* FAQ ACCORDION LIST */}
        <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
            Common Questions & Answers
          </h2>

          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-stone-500 text-xs sm:text-sm space-y-2">
              <p>No questions matched "{searchQuery}".</p>
              <button
                onClick={() => setSearchQuery('')}
                className="text-amber-800 font-bold underline cursor-pointer"
              >
                Clear Search Query
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-stone-200 rounded-2xl overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-4 sm:p-5 text-left flex justify-between items-center gap-4 bg-stone-50/60 hover:bg-amber-50/40 transition-colors cursor-pointer"
                    >
                      <span className="font-serif font-bold text-stone-900 text-sm sm:text-base">
                        {faq.q}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-amber-800 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-stone-400 shrink-0" />
                      )}
                    </button>

                    {isOpen && (
                      <div className="p-4 sm:p-5 bg-white border-t border-stone-100 text-stone-600 text-xs sm:text-sm leading-relaxed animate-fadeIn">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* STILL HAVE QUESTIONS CONTACT BANNER */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 flex flex-wrap justify-between items-center gap-6 shadow-md">
          <div className="space-y-1">
            <h3 className="font-serif text-lg font-bold text-amber-400">Still Need Direct Assistance?</h3>
            <p className="text-xs text-stone-300">
              Speak directly with our Dubai carpet specialists for immediate advice or custom quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`}
              className="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Hotline</span>
            </a>
            <a
              href={`https://wa.me/${(siteSettings?.whatsappNumber || '971554078652').replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};
