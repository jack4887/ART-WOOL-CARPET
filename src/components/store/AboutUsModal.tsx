import React from 'react';
import { X, Award, ShieldCheck, Sparkles, MapPin, Phone, Users, CheckCircle2 } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

interface AboutUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutUsModal: React.FC<AboutUsModalProps> = ({ isOpen, onClose }) => {
  const { siteSettings } = useAdmin();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* HEADER */}
        <div className="relative bg-gradient-to-r from-amber-950 via-stone-900 to-amber-900 text-white p-6 sm:p-8">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-stone-900/80 hover:bg-stone-800 text-white rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-[10px] uppercase tracking-wider rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Heritage & Master Craftsmanship
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            About Art Wool Carpet
          </h2>
          <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-xl">
            {siteSettings?.storeTitle || 'Art Wool Carpet — Migdigit IT Solution'} • Dubai Showroom & Global Weaving Looms
          </p>
        </div>

        {/* CONTENT BODY */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-stone-800 text-xs sm:text-sm leading-relaxed">
          
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-700" /> Decades of Hand-Knotted Excellence
            </h3>
            <p className="text-stone-600 leading-relaxed">
              Founded with a passion for architectural luxury and textile heritage, Art Wool Carpet brings timeless Persian, Turkish, and Ghazni wool masterpieces directly from artisanal village looms to royal palaces, luxury residences, and interior design firms globally.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
              <span className="font-mono text-2xl font-black text-amber-900">100%</span>
              <h4 className="font-bold text-stone-900 text-xs">New Zealand Wool</h4>
              <p className="text-[11px] text-stone-500">Pure organic fleece spun into high knot-density yarns.</p>
            </div>
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
              <span className="font-mono text-2xl font-black text-amber-900">500+</span>
              <h4 className="font-bold text-stone-900 text-xs">Masterpiece Carpets</h4>
              <p className="text-[11px] text-stone-500">Ready in Dubai showroom inventory & bespoke orders.</p>
            </div>
            <div className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200/60 space-y-1">
              <span className="font-mono text-2xl font-black text-amber-900">480+</span>
              <h4 className="font-bold text-stone-900 text-xs">5-Star Google Reviews</h4>
              <p className="text-[11px] text-stone-500">Trusted by interior architects and private collectors.</p>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-stone-200">
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-700" /> Our Commitments & Guarantees
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-700">
              <li className="flex items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Certificate of Authenticity:</strong> Every hand-knotted carpet includes master weaver signature origin documents.</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>White-Glove Installation:</strong> Free in-home trial & positioning across Dubai, Abu Dhabi, and GCC.</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Bespoke Custom Weaving:</strong> Custom sizes up to 20×30 feet crafted in 8-12 weeks.</span>
              </li>
              <li className="flex items-start gap-2 bg-stone-50 p-3 rounded-xl border border-stone-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span><strong>Life-Time Wash Service:</strong> Specialized organic wool carpet washing & fringe restoration.</span>
              </li>
            </ul>
          </div>

          <div className="bg-stone-900 text-white p-5 rounded-2xl space-y-2 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h4 className="font-bold text-amber-400 text-sm">Visit Dubai Main Showroom</h4>
              <p className="text-xs text-stone-300">{siteSettings?.showroomAddress || 'IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai'}</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`tel:${siteSettings?.hotlinePhone || '0554078652'}`}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl transition-colors inline-flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" /> {siteSettings?.hotlinePhone || '055 407 8652'}
              </a>
            </div>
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
