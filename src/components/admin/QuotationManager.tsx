import React, { useState } from 'react';
import { FileText, Send, CheckCircle, Clock, Building, Home, DollarSign, Calculator } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const QuotationManager: React.FC = () => {
  const { quotations, updateQuotationStatus } = useAdmin();
  const { formatPrice } = useStore();

  const [selectedQuoteId, setSelectedQuoteId] = useState<string | null>(null);
  const [quotedPriceInput, setQuotedPriceInput] = useState<number>(45000);

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Custom Carpet & B2B Quotations Engine</h2>
          <p className="text-xs text-stone-500">Review custom loom requests for villas, hotels, and mosques & issue formal price proposals</p>
        </div>
      </div>

      {/* QUOTATIONS TABLE */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 uppercase tracking-wider">
                <th className="p-3">RFQ # & Date</th>
                <th className="p-3">Project & Client Name</th>
                <th className="p-3">Dimensions & Area</th>
                <th className="p-3">Material & Palette</th>
                <th className="p-3 text-right">Budget / Quoted AED</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-stone-50/80">
                  <td className="p-3">
                    <span className="font-mono font-bold text-stone-900 block">{q.requestNumber}</span>
                    <span className="text-[10px] text-stone-400">{new Date(q.createdAt).toLocaleDateString()}</span>
                  </td>

                  <td className="p-3 font-medium">
                    <p className="font-bold text-stone-900">{q.customerName}</p>
                    <p className="text-[10px] text-stone-500">{q.email} • {q.phone}</p>
                    <span className="text-[10px] bg-stone-100 px-2 py-0.5 rounded text-amber-800 font-bold">
                      {q.projectType}
                    </span>
                  </td>

                  <td className="p-3">
                    <span className="font-bold text-stone-800 block">{q.lengthFt} × {q.widthFt} ft</span>
                    <span className="text-[10px] text-amber-800 font-mono font-bold">{q.totalSqFt} sq ft ({q.shape})</span>
                  </td>

                  <td className="p-3">
                    <p className="text-stone-800 font-medium line-clamp-1">{q.materialPreference}</p>
                    <p className="text-[10px] text-stone-400">{q.colorPalette}</p>
                  </td>

                  <td className="p-3 text-right">
                    {q.quotedPriceAED ? (
                      <span className="font-bold text-emerald-700 text-sm">{formatPrice(q.quotedPriceAED)}</span>
                    ) : (
                      <span className="text-stone-400 font-mono">Est: {formatPrice(q.estimatedBudgetAED || 0)}</span>
                    )}
                  </td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        q.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : q.status === 'Quotation Sent'
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>

                  <td className="p-3 text-center">
                    <button
                      onClick={() => {
                        setSelectedQuoteId(q.id);
                        setQuotedPriceInput(q.quotedPriceAED || q.totalSqFt * 110);
                      }}
                      className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-[11px] font-bold shadow-sm"
                    >
                      Process Quote
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ISSUE QUOTE FORM MODAL */}
      {selectedQuoteId && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 border border-stone-200 shadow-2xl">
            <h3 className="font-serif font-bold text-stone-900 text-base">Issue Formal Price Proposal</h3>
            
            <div className="space-y-2 text-xs">
              <label className="block text-stone-700 font-semibold">Calculated Total Price (AED)</label>
              <input
                type="number"
                value={quotedPriceInput}
                onChange={(e) => setQuotedPriceInput(Number(e.target.value))}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-lg font-bold text-stone-900 outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => {
                  updateQuotationStatus(selectedQuoteId, 'Quotation Sent', quotedPriceInput);
                  setSelectedQuoteId(null);
                }}
                className="flex-1 py-2.5 bg-amber-600 text-white font-bold rounded-xl text-xs"
              >
                Send Proposal to Client
              </button>

              <button
                onClick={() => setSelectedQuoteId(null)}
                className="px-4 py-2.5 bg-stone-100 text-stone-700 font-bold rounded-xl text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
