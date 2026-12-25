import React, { useState } from 'react';
import { X, Ruler, Sparkles, Send, CheckCircle, Calculator, Building, Home, Shield } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const CustomCarpetModal: React.FC = () => {
  const { isCustomQuoteModalOpen, setIsCustomQuoteModalOpen, submitCustomQuoteRequest, formatPrice } = useStore();

  const [lengthFt, setLengthFt] = useState<number>(10);
  const [widthFt, setWidthFt] = useState<number>(8);
  const [projectType, setProjectType] = useState<'Villa' | 'Hotel' | 'Mosque' | 'Office' | 'Residential' | 'Other'>('Villa');
  const [shape, setShape] = useState<string>('Rectangular');
  const [material, setMaterial] = useState<string>('100% Ghazni Wool & Silk Accent');
  const [colorPalette, setColorPalette] = useState<string>('Royal Gold & Cream');
  const [customerName, setCustomerName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [submittedRequestNumber, setSubmittedRequestNumber] = useState<string | null>(null);

  if (!isCustomQuoteModalOpen) return null;

  const totalSqFt = lengthFt * widthFt;
  const totalSqM = (totalSqFt * 0.092903).toFixed(1);
  const estimatedRatePerSqFt = 85; // base estimation for custom loom
  const estimatedCostAED = totalSqFt * estimatedRatePerSqFt;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const req = submitCustomQuoteRequest({
      customerName: customerName || 'Valued Client',
      email: email || 'client@artwool.ae',
      phone: phone || '+971 50 000 0000',
      projectType,
      lengthFt,
      widthFt,
      totalSqFt,
      shape,
      materialPreference: material,
      colorPalette,
      notes
    });
    setSubmittedRequestNumber(req.requestNumber);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Ruler className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Custom Carpet Calculator & Quote</h2>
              <p className="text-xs text-stone-400">Tailored dimensions, custom colors & hotel/villa loom production</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsCustomQuoteModalOpen(false);
              setSubmittedRequestNumber(null);
            }}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 overflow-y-auto space-y-6">
          {submittedRequestNumber ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">Quote Request Submitted!</h3>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Thank you. Your Reference ID is <span className="font-mono font-bold text-amber-800">{submittedRequestNumber}</span>. Our master rug architect will contact you within 2 business hours with a formal proposal.
              </p>
              <button
                onClick={() => {
                  setIsCustomQuoteModalOpen(false);
                  setSubmittedRequestNumber(null);
                }}
                className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* AREA CALCULATOR BOX */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-900 uppercase tracking-wider">
                  <Calculator className="w-4 h-4 text-amber-700" />
                  <span>Interactive Dimensions Calculator</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Length (Feet)</label>
                    <input
                      type="number"
                      min="2"
                      max="200"
                      value={lengthFt}
                      onChange={(e) => setLengthFt(Number(e.target.value))}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-sm font-bold text-stone-900 focus:border-amber-600 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-700 mb-1">Width (Feet)</label>
                    <input
                      type="number"
                      min="2"
                      max="200"
                      value={widthFt}
                      onChange={(e) => setWidthFt(Number(e.target.value))}
                      className="w-full bg-white border border-stone-300 rounded-xl px-3 py-2 text-sm font-bold text-stone-900 focus:border-amber-600 outline-none"
                    />
                  </div>
                </div>

                {/* CALCULATED RESULTS BAR */}
                <div className="pt-2 border-t border-amber-200/60 flex flex-wrap justify-between items-center text-xs text-amber-900 font-semibold">
                  <span>
                    Calculated Area: <strong className="text-stone-900 text-sm font-mono">{totalSqFt} sq ft</strong> ({totalSqM} m²)
                  </span>
                  <span>
                    Est. Custom Price: <strong className="text-amber-800 text-sm">{formatPrice(estimatedCostAED)}</strong>
                  </span>
                </div>
              </div>

              {/* PROJECT TYPE & SHAPE */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Project Category</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium text-stone-800"
                  >
                    <option value="Villa">Luxury Private Villa</option>
                    <option value="Hotel">Hotel / Hospitality Suite</option>
                    <option value="Mosque">Mosque / Majlis Prayer Hall</option>
                    <option value="Office">Corporate Headquarters</option>
                    <option value="Residential">Apartment / Penthouse</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Carpet Shape</label>
                  <select
                    value={shape}
                    onChange={(e) => setShape(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium text-stone-800"
                  >
                    <option value="Rectangular">Standard Rectangular</option>
                    <option value="Runner">Hallway Long Runner</option>
                    <option value="Round">Circular / Round</option>
                    <option value="Square">Square</option>
                    <option value="Custom Cutout">Custom L-Shape / Cutouts</option>
                  </select>
                </div>
              </div>

              {/* MATERIAL & COLOR */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Preferred Material</label>
                  <input
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="e.g., 100% New Zealand Wool"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none text-stone-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-stone-700 mb-1">Color Palette</label>
                  <input
                    type="text"
                    value={colorPalette}
                    onChange={(e) => setColorPalette(e.target.value)}
                    placeholder="e.g., Emerald Green with Gold accents"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none text-stone-800"
                  />
                </div>
              </div>

              {/* CONTACT DETAILS */}
              <div className="space-y-2 pt-2 border-t border-stone-200">
                <p className="text-xs font-bold text-stone-900 uppercase tracking-wider">Contact Information</p>
                <div className="grid grid-cols-3 gap-3 text-xs">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone / WhatsApp *"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                  />
                </div>
              </div>

              <textarea
                rows={2}
                placeholder="Special Instructions / Room architectural notes..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 text-xs outline-none"
              />

              <button
                type="submit"
                className="w-full py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Quotation Request</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
