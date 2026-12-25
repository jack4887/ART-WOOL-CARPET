import React from 'react';
import { X, Grid, Trash2, ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ComparisonModal: React.FC = () => {
  const { isCompareModalOpen, setIsCompareModalOpen, compareList, toggleCompare, clearCompare, formatPrice, addToCart } = useStore();

  if (!isCompareModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-5xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Grid className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Side-by-Side Carpet Comparison</h2>
              <p className="text-xs text-stone-400">Comparing specifications, knot density, weaving & prices</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {compareList.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs text-stone-400 hover:text-rose-400 flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear All
              </button>
            )}
            <button
              onClick={() => setIsCompareModalOpen(false)}
              className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* COMPARISON MATRIX TABLE */}
        <div className="p-6 overflow-x-auto overflow-y-auto">
          {compareList.length === 0 ? (
            <div className="text-center py-12 text-stone-400 space-y-3">
              <Grid className="w-12 h-12 text-stone-300 mx-auto" />
              <p className="font-serif text-lg font-bold text-stone-700">No carpets selected for comparison</p>
              <p className="text-xs text-stone-500">Click the grid comparison icon on any product card to add up to 4 carpets.</p>
            </div>
          ) : (
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr>
                  <th className="p-3 bg-stone-100 font-bold text-stone-500 uppercase tracking-wider w-40 border-b">Feature</th>
                  {compareList.map((p) => (
                    <th key={p.id} className="p-3 bg-stone-50 border border-stone-200 text-center min-w-[200px]">
                      <div className="space-y-2">
                        <img src={p.images[0]} alt={p.name} className="w-24 h-24 object-cover rounded-xl mx-auto border border-stone-200 shadow-sm" />
                        <h4 className="font-serif font-bold text-stone-900 text-xs line-clamp-1">{p.name}</h4>
                        <p className="font-mono text-[10px] text-stone-400">{p.sku}</p>
                        <button
                          onClick={() => toggleCompare(p)}
                          className="text-[10px] text-rose-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Base Price (AED)</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center font-bold text-amber-800 text-sm border-x border-stone-200">
                      {formatPrice(p.basePrice)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Material</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center border-x border-stone-200">{p.specifications.material}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Origin</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center font-semibold border-x border-stone-200">{p.specifications.origin}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Weaving Method</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center border-x border-stone-200">{p.specifications.weavingMethod}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Pattern / Design</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center border-x border-stone-200">{p.specifications.pattern}</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Pile Height (mm)</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center font-mono border-x border-stone-200">{p.specifications.pileHeightMm} mm</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Knot Density</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center font-mono border-x border-stone-200">
                      {p.specifications.knotDensityPerSqIn ? `${p.specifications.knotDensityPerSqIn} KPSI` : 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Rating</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center font-bold text-amber-600 border-x border-stone-200">★ {p.rating} / 5.0</td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3 font-bold text-stone-700 bg-stone-50">Action</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="p-3 text-center border-x border-stone-200">
                      <button
                        onClick={() => addToCart(p, p.sizes[0])}
                        className="w-full py-2 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-amber-700 flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                        <span>Add to Cart</span>
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
};
