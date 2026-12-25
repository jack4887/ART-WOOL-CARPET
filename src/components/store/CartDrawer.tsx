import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ShieldCheck, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { t } from '../../utils/translations';

interface CartDrawerProps {
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onOpenCheckout }) => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateCartQuantity, cartTotalAED, formatPrice, language } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // AED
  const [couponApplied, setCouponApplied] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'ARTWOOL10' || couponCode.toUpperCase() === 'WELCOME10') {
      const disc = cartTotalAED * 0.1;
      setAppliedDiscount(disc);
      setCouponApplied(true);
    } else {
      alert(language === 'ar' ? 'رمز الكوبون غير صحيح. جرب ARTWOOL10 لخصم 10%' : 'Invalid coupon code. Try ARTWOOL10 for 10% off.');
    }
  };

  const finalTotalAED = Math.max(0, cartTotalAED - appliedDiscount);
  const vatAED = finalTotalAED * 0.05;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-sm flex justify-end font-sans animate-fadeIn">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden">
        
        {/* DRAWER HEADER */}
        <div className="p-4 bg-stone-900 text-white flex justify-between items-center border-b border-stone-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif font-bold text-base">{language === 'ar' ? `حقيبة التسوق (${cart.length})` : `Shopping Bag (${cart.length})`}</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* CART ITEMS LIST */}
        <div className="flex-1 p-4 overflow-y-auto divide-y divide-stone-100">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400 space-y-3">
              <ShoppingBag className="w-16 h-16 text-stone-300 stroke-1" />
              <p className="font-serif text-lg text-stone-700 font-bold">{language === 'ar' ? 'سلة التسوق فارغة' : 'Your bag is empty'}</p>
              <p className="text-xs text-stone-500">{language === 'ar' ? 'استكشف تشكيلات السجاد الفاخر لإضافة المنتجات.' : 'Explore our luxury Persian, Wool & Turkish carpets to add items.'}</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                {language === 'ar' ? 'تصفح التشكيلات' : 'Browse Collections'}
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="py-4 flex gap-3 items-start">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-xl object-cover border border-stone-200"
                />
                
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif font-bold text-stone-900 text-xs line-clamp-1">
                      {item.product.name}
                    </h4>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-stone-400 hover:text-rose-600 transition-colors p-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-[11px] text-amber-800 font-semibold">
                    {language === 'ar' ? `المقاس: ${item.selectedSize.label} (${item.calculatedSqFt} قدم2)` : `Size: ${item.selectedSize.label} (${item.calculatedSqFt} sq ft)`}
                  </p>

                  <p className="text-[11px] text-stone-400">SKU: {item.product.sku}</p>

                  <div className="flex justify-between items-center pt-1">
                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 bg-stone-100 rounded-lg p-1 border border-stone-200 text-xs font-bold">
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-stone-200 rounded cursor-pointer"
                      >
                        <Minus className="w-3 h-3 text-stone-700" />
                      </button>
                      <span className="w-4 text-center text-stone-900">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-stone-200 rounded cursor-pointer"
                      >
                        <Plus className="w-3 h-3 text-stone-700" />
                      </button>
                    </div>

                    <span className="font-bold text-stone-900 text-sm">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* FOOTER SUMMARY & CHECKOUT BUTTON */}
        {cart.length > 0 && (
          <div className="p-4 bg-stone-50 border-t border-stone-200 space-y-3">
            
            {/* Coupon Box */}
            <div className="flex gap-2 text-xs">
              <div className="flex-1 flex items-center bg-white border border-stone-200 rounded-xl px-3 py-1.5">
                <Tag className="w-3.5 h-3.5 text-stone-400 me-2" />
                <input
                  type="text"
                  placeholder={language === 'ar' ? 'رمز الكوبون (ARTWOOL10)' : 'Coupon code (ARTWOOL10)'}
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="w-full bg-transparent text-xs outline-none uppercase font-semibold text-stone-800"
                />
              </div>
              <button
                onClick={handleApplyCoupon}
                className="px-3 py-1.5 bg-stone-800 text-white rounded-xl font-semibold text-xs hover:bg-stone-700 cursor-pointer"
              >
                {language === 'ar' ? 'تطبيق' : 'Apply'}
              </button>
            </div>

            {couponApplied && (
              <div className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 p-2 rounded-lg border border-emerald-200">
                <Check className="w-3.5 h-3.5" /> {language === 'ar' ? 'تم تطبيق كوبون ARTWOOL10 (خصم 10%)' : 'Coupon ARTWOOL10 applied (-10% discount)'}
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>{t('subtotal', language)}</span>
                <span className="font-semibold text-stone-900">{formatPrice(cartTotalAED)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>{language === 'ar' ? 'الخصم' : 'Discount'}</span>
                  <span>-{formatPrice(appliedDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>{language === 'ar' ? 'ضريبة القيمة المضافة (5%)' : 'Estimated VAT (5%)'}</span>
                <span>{formatPrice(vatAED)}</span>
              </div>
              <div className="flex justify-between font-bold text-stone-900 text-sm pt-2 border-t border-stone-200">
                <span>{language === 'ar' ? 'الإجمالي النهائي' : 'Total Amount'}</span>
                <span className="text-amber-800">{formatPrice(finalTotalAED + vatAED)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                onOpenCheckout();
              }}
              className="w-full py-3.5 bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg shadow-amber-900/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>{t('checkoutNow', language)}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
