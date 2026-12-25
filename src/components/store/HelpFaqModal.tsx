import React, { useState } from 'react';
import { X, HelpCircle, ChevronDown, ShieldCheck, Truck, Sparkles, RefreshCw } from 'lucide-react';

interface HelpFaqModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HelpFaqModal: React.FC<HelpFaqModalProps> = ({ isOpen, onClose }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  if (!isOpen) return null;

  const faqs = [
    {
      q: 'How do I choose the correct carpet size for my living room or bedroom?',
      a: 'For living rooms, all front legs of your sofa and armchairs should ideally rest on the rug (e.g. 8x10 or 9x12 ft). For bedrooms, an 8x10 or 9x12 ft carpet placed horizontally under the bed ensures a generous soft border around the sides.'
    },
    {
      q: 'Are your Persian and Turkish carpets 100% hand-knotted authentic?',
      a: 'Yes! Every hand-knotted carpet in our catalog is crafted by master artisans using 100% pure New Zealand wool, natural Ghazni wool, or pure mulberry silk. Each rug includes an official Certificate of Authenticity with knot density details.'
    },
    {
      q: 'What is white-glove home delivery and carpet trial?',
      a: 'In the UAE and GCC, our team brings up to 3 carpet options directly to your home or villa. You can preview the carpets under your natural home lighting before finalizing your choice.'
    },
    {
      q: 'Can I order a custom carpet size or bespoke design?',
      a: 'Absolutely. We offer custom hand-knotted, hand-tufted, and hand-woven carpet manufacturing. You can specify exact dimensions, color codes, and pile height. Custom weaving typically takes 8–12 weeks.'
    },
    {
      q: 'How should I clean and care for my wool carpet?',
      a: 'Vacuum regularly without a rotating beater bar. Spot clean spills immediately with mild soap and lukewarm water. We also provide specialized professional organic wool carpet washing and fringe restoration services.'
    },
    {
      q: 'What payment methods and currency options do you support?',
      a: 'We accept Credit/Debit Cards, Apple Pay, Bank Transfers, Cash on Delivery (UAE), and Tabby 4-month interest-free installments. Supported currencies include AED, USD, SAR, EUR, and GBP.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <div className="relative bg-gradient-to-r from-stone-900 via-amber-950 to-stone-900 text-white p-6 sm:p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-stone-900/80 hover:bg-stone-800 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-[10px] uppercase tracking-wider rounded-full mb-2">
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" /> Customer Support & Sizing Help
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Help Center & FAQ
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            Answers to common questions regarding carpet sizing, hand-knotted authenticity, white-glove shipping, and custom weaving orders.
          </p>
        </div>

        {/* CONTENT BODY */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 text-stone-800 text-xs sm:text-sm">
          
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50/50 transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left font-bold text-stone-900 flex justify-between items-center gap-4 hover:bg-amber-50/50 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-stone-500 transition-transform ${isOpen ? 'rotate-180 text-amber-800' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-4 text-stone-600 text-xs leading-relaxed border-t border-stone-200/60 pt-3 bg-white">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* FOOTER */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-stone-900 text-white font-bold text-xs rounded-xl hover:bg-stone-800 cursor-pointer"
          >
            Close Page
          </button>
        </div>

      </div>
    </div>
  );
};
