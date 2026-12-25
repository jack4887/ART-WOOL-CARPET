import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Truck, ShieldCheck, MapPin, Smartphone, User, FileText, ArrowRight, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAdmin } from '../../context/AdminContext';
import { t } from '../../utils/translations';
import { Order } from '../../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, cartTotalAED, formatPrice, submitNewOrder, language } = useStore();
  const { siteSettings } = useAdmin();

  const [fullName, setFullName] = useState('Khalid Al-Maktoum');
  const [email, setEmail] = useState('khalid@royal.ae');
  const [mobile, setMobile] = useState('+971 50 112 3456');
  const [addressLine, setAddressLine] = useState('Villa 18, Street 12, Sector E, Emirates Hills');
  const [city, setCity] = useState('Dubai');
  const [deliveryMethod, setDeliveryMethod] = useState<'Standard' | 'Express' | 'Store Pickup' | 'Scheduled'>('Standard');
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Apple Pay' | 'Cash on Delivery' | 'Bank Transfer'>('Credit Card');
  
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const shippingFee = deliveryMethod === 'Express' ? 150 : deliveryMethod === 'Store Pickup' ? 0 : 50;
  const vatAED = cartTotalAED * 0.05;
  const grandTotalAED = cartTotalAED + shippingFee + vatAED;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrd = submitNewOrder({
      customerName: fullName,
      customerEmail: email,
      customerPhone: mobile,
      deliveryMethod,
      paymentMethod,
      shippingAddress: {
        id: `addr-${Date.now()}`,
        title: 'Home',
        fullName,
        mobile,
        addressLine,
        city,
        area: 'Emirates Hills',
        country: 'United Arab Emirates'
      }
    });

    setCreatedOrder(newOrd);
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">{t('checkoutTitle', language)}</h2>
              <p className="text-xs text-stone-400">{language === 'ar' ? 'شركة آرت وول كربت • بوابة دفع آمنة ومعتمدة' : 'Art Wool Carpet • Encrypted 256-Bit Payment Gateway'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 overflow-y-auto space-y-6">
          {createdOrder ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="font-serif text-3xl font-bold text-stone-900">Order Confirmed!</h3>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Thank you, <strong className="text-stone-900">{createdOrder.customerName}</strong>! Your order number is{' '}
                <span className="font-mono font-bold text-amber-800">{createdOrder.orderNumber}</span>.
              </p>

              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 max-w-md mx-auto text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-stone-500">Tracking Number:</span>
                  <span className="font-mono font-bold text-stone-900">{createdOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Delivery Method:</span>
                  <span className="font-bold text-stone-900">{createdOrder.deliveryMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-500">Payment Status:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">{createdOrder.paymentStatus}</span>
                </div>
                <div className="flex justify-between border-t border-stone-200 pt-2 font-bold text-stone-900">
                  <span>Grand Total:</span>
                  <span className="text-amber-800 text-sm">{formatPrice(createdOrder.totalAED)}</span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="px-8 py-3 bg-stone-900 text-white rounded-xl text-xs font-bold"
              >
                Back to Store
              </button>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* LEFT COLUMN: CUSTOMER & ADDRESS */}
              <div className="space-y-4">
                <p className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-4 h-4 text-amber-700" />
                  <span>1. Customer & Shipping Details</span>
                </p>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 mb-1 font-semibold">Mobile *</label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Address Line *</label>
                    <input
                      type="text"
                      required
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-600 mb-1 font-semibold">Emirate / City *</label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                    >
                      <option value="Dubai">Dubai</option>
                      <option value="Abu Dhabi">Abu Dhabi</option>
                      <option value="Sharjah">Sharjah</option>
                      <option value="Ajman">Ajman</option>
                      <option value="RAK">Ras Al Khaimah</option>
                      <option value="Fujairah">Fujairah</option>
                      <option value="UAQ">Umm Al Quwain</option>
                    </select>
                  </div>
                </div>

                {/* DELIVERY OPTIONS */}
                <p className="text-xs font-bold text-stone-900 uppercase tracking-wider pt-2 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-700" />
                  <span>{language === 'ar' ? '2. طريقة التوصيل' : '2. Delivery Method'}</span>
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'Standard', name: language === 'ar' ? 'توصيل قياسي' : 'Standard Delivery', fee: '50 AED', desc: language === 'ar' ? '2-3 أيام عمل' : '2-3 Business Days' },
                    { id: 'Express', name: language === 'ar' ? 'توصيل سريع فاخر' : 'White-Glove Express', fee: '150 AED', desc: language === 'ar' ? 'خلال 24 ساعة' : '24-Hour Express' },
                    { id: 'Store Pickup', name: language === 'ar' ? 'استلام من المعرض' : 'Showroom Pickup', fee: language === 'ar' ? 'مجاناً' : 'FREE', desc: language === 'ar' ? 'واحة دبي للسيليكون' : 'Dubai Silicon Oasis' },
                    { id: 'Scheduled', name: language === 'ar' ? 'توصيل بموعد محدد' : 'Scheduled Date', fee: '50 AED', desc: language === 'ar' ? 'تحديد الوقت واليوم' : 'Pick Date & Time' }
                  ].map((m) => (
                    <div
                      key={m.id}
                      onClick={() => setDeliveryMethod(m.id as any)}
                      className={`p-2.5 rounded-xl border cursor-pointer transition-all ${
                        deliveryMethod === m.id
                          ? 'bg-amber-50 border-amber-600 text-amber-900 font-bold'
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">{m.name}</span>
                        <span className="text-[10px] bg-stone-200 px-1.5 py-0.5 rounded">{m.fee}</span>
                      </div>
                      <p className="text-[10px] text-stone-500 mt-0.5">{m.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN: PAYMENT & SUMMARY */}
              <div className="space-y-4">
                <p className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-amber-700" />
                  <span>3. Payment Options</span>
                </p>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { id: 'Credit Card', name: 'Credit / Debit Card', badge: 'Visa/Mastercard/Amex' },
                    { id: 'Apple Pay', name: 'Apple Pay', badge: 'Instant Touch ID' },
                    { id: 'Tabby Installments', name: 'Tabby Buy Now Pay Later', badge: '4 Payments' },
                    { id: 'Cash on Delivery', name: 'Cash on Delivery', badge: 'Pay on Arrival' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaymentMethod(p.id as any)}
                      className={`p-3 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                        paymentMethod === (p.id as any)
                          ? 'bg-stone-900 text-amber-400 border-stone-900 shadow-md ring-2 ring-amber-500/50'
                          : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <span className="font-bold text-xs">{p.name}</span>
                      <span className={`text-[9px] font-mono mt-1 ${paymentMethod === (p.id as any) ? 'text-stone-300' : 'text-stone-500'}`}>
                        {p.badge}
                      </span>
                    </button>
                  ))}
                </div>

                {/* DYNAMIC PAYMENT METHOD DETAILS */}
                {paymentMethod === 'Credit Card' && (
                  <div className="bg-stone-900 text-stone-100 p-4 rounded-2xl space-y-3 text-xs border border-stone-800 animate-fadeIn">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800">
                      <span className="font-serif font-bold text-amber-400 flex items-center gap-1.5">
                        <CreditCard className="w-4 h-4" /> Card Information
                      </span>
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                        256-Bit SSL Encrypted
                      </span>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-mono text-stone-400 mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="4532 •••• •••• 8892"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 font-mono text-stone-200 outline-none focus:border-amber-500"
                        defaultValue="4532 9182 7210 8892"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] uppercase font-mono text-stone-400 mb-1">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 font-mono text-stone-200 outline-none focus:border-amber-500"
                          defaultValue="08 / 28"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-mono text-stone-400 mb-1">CVV / CVC</label>
                        <input
                          type="password"
                          maxLength={4}
                          placeholder="•••"
                          className="w-full bg-stone-950 border border-stone-800 rounded-xl p-2.5 font-mono text-stone-200 outline-none focus:border-amber-500"
                          defaultValue="882"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'Apple Pay' && (
                  <div className="bg-stone-900 text-white p-4 rounded-2xl text-center space-y-2 border border-stone-800">
                    <Smartphone className="w-8 h-8 text-amber-400 mx-auto" />
                    <p className="text-xs font-bold">Fast Touch ID / Face ID Apple Pay Authorization</p>
                    <p className="text-[10px] text-stone-400">Your shipping address and payment token will be confirmed upon pressing order below.</p>
                  </div>
                )}

                {(paymentMethod as any) === 'Tabby Installments' && (
                  <div className="bg-emerald-950/40 text-emerald-200 p-4 rounded-2xl space-y-2 border border-emerald-800/60 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-emerald-400 flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" /> Split in 4 Interest-Free Payments
                      </span>
                      <span className="text-[10px] bg-emerald-900/60 text-emerald-300 font-mono px-2 py-0.5 rounded">
                        0% APR
                      </span>
                    </div>
                    <p className="text-[11px] text-emerald-200/80">
                      Pay <strong>{formatPrice(grandTotalAED / 4)}</strong> today, and the rest in 3 monthly installments. No hidden fees.
                    </p>
                  </div>
                )}

                {/* SUMMARY BOX */}
                <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-2 text-xs">
                  <p className="font-bold text-stone-900 uppercase tracking-wider">Order Summary ({cart.length} Items)</p>
                  
                  <div className="divide-y divide-stone-200 max-h-32 overflow-y-auto">
                    {cart.map((item) => (
                      <div key={item.id} className="py-1.5 flex justify-between items-center text-[11px]">
                        <span className="truncate max-w-[180px]">{item.product.name} ({item.selectedSize.label})</span>
                        <span className="font-mono font-semibold">{formatPrice(item.unitPrice * item.quantity)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-stone-200 space-y-1 text-stone-600">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>{formatPrice(cartTotalAED)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Shipping Fee</span>
                      <span>{formatPrice(shippingFee)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>VAT (5%)</span>
                      <span>{formatPrice(vatAED)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-stone-900 text-sm pt-2 border-t border-stone-300">
                      <span>Grand Total</span>
                      <span className="text-amber-800">{formatPrice(grandTotalAED)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-2xl text-xs uppercase tracking-wider shadow-lg shadow-amber-900/30 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Confirm & Complete Order</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
