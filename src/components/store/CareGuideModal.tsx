import React, { useState } from 'react';
import { X, Sparkles, Droplets, Sun, Wind, ShieldAlert, Check, RefreshCw } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CareGuideModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { language } = useStore();
  const [activeTab, setActiveTab] = useState<'wool' | 'silk' | 'blend' | 'kilim'>('wool');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/80 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-amber-800/20 text-stone-900">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-stone-950 via-amber-950 to-stone-900 text-white p-6 sm:p-8 rounded-t-3xl relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-2">
            <span className="px-3 py-1 bg-amber-600/30 text-amber-300 text-[10px] font-extrabold uppercase tracking-widest rounded-full border border-amber-500/40">
              {language === 'ar' ? 'دليل العناية بالسجاد الفاخر' : 'Luxury Carpet Care Guide'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold">
              {language === 'ar' ? 'كيفية الحفاظ على السجاد اليدوي' : 'Preserving Your Hand-Knotted Masterpiece'}
            </h2>
            <p className="text-stone-300 text-xs sm:text-sm max-w-xl">
              {language === 'ar'
                ? 'إرشادات النظافة والحفاظ على ألوان وجودة الصوف والحرير الطبيعي ليدوم لأجيال.'
                : 'Expert maintenance, stain removal, and care routines tailored for natural wool and silk fibers.'}
            </p>
          </div>
        </div>

        {/* MATERIAL TABS */}
        <div className="p-4 sm:p-6 bg-stone-50 border-b border-stone-200 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveTab('wool')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'wool'
                ? 'bg-amber-800 text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            🐑 {language === 'ar' ? 'سجاد الصوف الجبلي' : '100% Highland Wool'}
          </button>

          <button
            onClick={() => setActiveTab('silk')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'silk'
                ? 'bg-amber-800 text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            ✨ {language === 'ar' ? 'الحرير الطبيعي الخالص' : 'Pure Mulberry Silk'}
          </button>

          <button
            onClick={() => setActiveTab('blend')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'blend'
                ? 'bg-amber-800 text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            🧵 {language === 'ar' ? 'مزيج الصوف والحرير' : 'Wool & Silk Blend'}
          </button>

          <button
            onClick={() => setActiveTab('kilim')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'kilim'
                ? 'bg-amber-800 text-white shadow-sm'
                : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
            }`}
          >
            🎨 {language === 'ar' ? 'الكليم والسجاد المنسوج' : 'Kilim & Flatweave'}
          </button>
        </div>

        {/* TAB CONTENT */}
        <div className="p-6 space-y-6">
          {activeTab === 'wool' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif font-bold text-lg text-amber-900">
                100% Highland Organic Wool Maintenance
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                High-altitude hand-spun wool contains natural lanolin oils that naturally repel dust and liquids. Proper care maintains its rich luster for over 50 years.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Wind className="w-4 h-4 text-amber-700" />
                    <span>Vacuuming Routine</span>
                  </div>
                  <p className="text-stone-600">Vacuum once weekly using suction only. Avoid rotating beater brush bars that can pull delicate hand-knotted fibers.</p>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-amber-700" />
                    <span>Liquid Spills & Stains</span>
                  </div>
                  <p className="text-stone-600">Blot liquid instantly with clean white cotton towel. Never rub! Use lukewarm water with mild white vinegar if needed.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'silk' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif font-bold text-lg text-amber-900">
                Pure Mulberry Natural Silk Fiber Care
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Silk carpets are masterworks with up to 1,000 knots per square inch. They feature a soft sheen and fine detail that requires gentle handling.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Sun className="w-4 h-4 text-amber-700" />
                    <span>Sunlight & Placement</span>
                  </div>
                  <p className="text-stone-600">Place in low-traffic areas away from direct sunlight. Rotate 180 degrees every 6 months for even wear.</p>
                </div>

                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-amber-700" />
                    <span>Professional Cleaning</span>
                  </div>
                  <p className="text-stone-600">Do not use chemical stain removers. Always request organic specialized hand-washing every 3-5 years.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'blend' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif font-bold text-lg text-amber-900">
                Wool & Silk Hybrid Weave Care
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Combines the durability of highland wool with the shimmering highlight lines of pure silk motifs.
              </p>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1 text-xs">
                <div className="font-bold text-amber-900 flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 text-amber-700" />
                  <span>Pile Brush Protocol</span>
                </div>
                <p className="text-stone-600">Gently brush in the natural direction of the pile using a soft-bristle garment brush to refresh silk highlights.</p>
              </div>
            </div>
          )}

          {activeTab === 'kilim' && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="font-serif font-bold text-lg text-amber-900">
                Flatweave & Reversible Kilim Rug Care
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Flatweave kilims are reversible. Flip the rug over annually to double its lifespan and ensure equal color aging.
              </p>

              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 space-y-1 text-xs">
                <div className="font-bold text-amber-900 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-amber-700" />
                  <span>Underlay Pad Protection</span>
                </div>
                <p className="text-stone-600">Always use a non-slip rug pad underneath to prevent slipping and protect flatweave fibers from floor friction.</p>
              </div>
            </div>
          )}

          {/* QUICK SUMMARY BOX */}
          <div className="bg-stone-900 text-white p-5 rounded-2xl space-y-2 text-xs">
            <div className="font-serif font-bold text-amber-400 text-sm">Need Professional Washing in UAE?</div>
            <p className="text-stone-300">
              Art Wool Carpet offers organic home pickup, washing, and re-fringing services across Dubai and Sharjah. Call <strong>055 407 8652</strong> to schedule a pickup.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
