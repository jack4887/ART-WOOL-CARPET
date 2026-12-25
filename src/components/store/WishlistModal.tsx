import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WishlistModal: React.FC<WishlistModalProps> = ({ isOpen, onClose }) => {
  const { wishlist, toggleWishlist, products, formatPrice, addToCart, setSelectedProductModal } = useStore();

  if (!isOpen) return null;

  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Heart className="w-5 h-5 fill-amber-400" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Your Saved Wishlist</h2>
              <p className="text-xs text-stone-400">{savedProducts.length} Luxury Carpets Bookmarked</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CONTENT BODY */}
        <div className="p-6 overflow-y-auto space-y-4">
          {savedProducts.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-16 h-16 bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto border border-amber-200">
                <Heart className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-serif font-bold text-lg text-stone-900">Your Wishlist is Empty</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Save your favorite hand-knotted Persian, Turkish, and Ghazni wool carpets while browsing the catalog.
              </p>
              <button
                onClick={onClose}
                className="mt-2 px-6 py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl hover:bg-amber-500 shadow-md transition-all cursor-pointer"
              >
                Explore Carpet Catalog
              </button>
            </div>
          ) : (
            <div className="space-y-3 divide-y divide-stone-100">
              {savedProducts.map((p) => {
                const defaultSize = p.sizes[0] || {
                  id: 'sz-std',
                  label: '6 x 9 ft',
                  widthFeet: 6,
                  lengthFeet: 9,
                  areaSqFt: 54,
                  priceMultiplier: 1.0
                };
                return (
                  <div key={p.id} className="pt-3 first:pt-0 flex items-center justify-between gap-4">
                    <div
                      onClick={() => {
                        setSelectedProductModal(p);
                        onClose();
                      }}
                      className="flex items-center gap-3 flex-1 cursor-pointer group"
                    >
                      <img
                        src={p.images[0] || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=300&q=80'}
                        alt={p.name}
                        className="w-16 h-16 rounded-xl object-cover border border-stone-200 group-hover:scale-105 transition-transform"
                      />
                      <div>
                        <h4 className="font-serif font-bold text-stone-900 text-sm group-hover:text-amber-800 transition-colors">
                          {p.name}
                        </h4>
                        <p className="text-[11px] text-stone-500">
                          SKU: <span className="font-mono text-stone-700">{p.sku}</span> • {p.category}
                        </p>
                        <span className="font-bold text-amber-900 text-xs mt-1 block">
                          {formatPrice(p.basePrice)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          addToCart(p, defaultSize, 1);
                        }}
                        className="px-3 py-2 bg-stone-900 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        title="Add default size to cart"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Add to Cart</span>
                      </button>

                      <button
                        onClick={() => toggleWishlist(p.id)}
                        className="p-2 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                        title="Remove from Wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* FOOTER */}
        {savedProducts.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-between items-center text-xs">
            <span className="text-stone-500 font-medium">All saved items backed by 30-day price match guarantee.</span>
            <button
              onClick={onClose}
              className="px-5 py-2 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
