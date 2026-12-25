import React, { useState } from 'react';
import { X, Building2, ShieldCheck, CheckCircle, Send, Award, Percent } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const WholesalePortalModal: React.FC = () => {
  const { isWholesaleModalOpen, setIsWholesaleModalOpen } = useStore();
  const [submitted, setSubmitted] = useState(false);

  if (!isWholesaleModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 text-purple-300 rounded-xl border border-purple-500/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Wholesale & Interior Designer B2B Portal</h2>
              <p className="text-xs text-stone-400">Up to 25% bulk discount for hotels, interior designers & retailers</p>
            </div>
          </div>
          <button
            onClick={() => {
              setIsWholesaleModalOpen(false);
              setSubmitted(false);
            }}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 overflow-y-auto space-y-6">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">Wholesale Account Request Received!</h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto">
                Our B2B corporate account manager will verify your Trade License and activate your Tiered Wholesale Discount rates within 4 hours.
              </p>
              <button
                onClick={() => {
                  setIsWholesaleModalOpen(false);
                  setSubmitted(false);
                }}
                className="px-6 py-2 bg-stone-900 text-white text-xs font-bold rounded-xl"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* TIERED BENEFITS BOX */}
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-4 text-xs space-y-2 text-purple-950">
                <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-purple-900">
                  <Percent className="w-4 h-4 text-purple-700" />
                  <span>Wholesale Account Benefits</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div>• Retail Retailer: 15% OFF</div>
                  <div>• Interior Designer: 20% OFF</div>
                  <div>• Hotel Project B2B: 25% OFF</div>
                  <div>• Extended Credit Payment Terms</div>
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Company / Studio Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Habtoor Grand Design"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Trade License Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="CN-1029384"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Contact Person Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@company.ae"
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-purple-900 hover:bg-purple-800 text-white font-bold rounded-2xl text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Apply for B2B Wholesale Account</span>
                </button>
              </form>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
