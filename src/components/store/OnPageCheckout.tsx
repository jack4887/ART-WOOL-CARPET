import React, { useState } from 'react';
import {
  CreditCard,
  ShieldCheck,
  Truck,
  CheckCircle2,
  User,
  MapPin,
  Phone,
  Mail,
  ArrowLeft,
  Lock,
  Sparkles,
  ShoppingBag,
  DollarSign,
  Gift,
  Send,
  Calendar,
  Building2
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { t } from '../../utils/translations';
import { sendOrderConfirmationEmail } from '../../utils/emailService';
import { Order } from '../../types';

interface OnPageCheckoutProps {
  onBackToStore: () => void;
}

export const OnPageCheckout: React.FC<OnPageCheckoutProps> = ({ onBackToStore }) => {
  const { cart, cartTotalAED, formatPrice, clearCart, submitNewOrder, language } = useStore();
  const { paymentConfig } = useAdmin();

  // Form Fields
  const [fullName, setFullName] = useState('Sheikh Rashid Al-Maktoum');
  const [email, setEmail] = useState('rashid@dubai.ae');
  const [mobile, setMobile] = useState('+971 50 123 4567');
  const [emirate, setEmirate] = useState('Dubai');
  const [addressLine, setAddressLine] = useState('Villa 42, Al Khail Street, Emirates Hills');
  const [deliveryNotes, setDeliveryNotes] = useState('Call concierge 15 mins prior to arrival.');

  const [deliveryMethod, setDeliveryMethod] = useState<'White-Glove Delivery & Assembly' | 'Express 24h Delivery' | 'Showroom Pickup'>('White-Glove Delivery & Assembly');
  const [paymentMethod, setPaymentMethod] = useState<'Credit / Debit Card' | 'Apple Pay' | 'Bank Transfer (IBAN)' | 'Cash on Delivery (COD)'>('Credit / Debit Card');

  // Credit card state
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8892');
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvc, setCardCvc] = useState('382');
  const [cardHolder, setCardHolder] = useState('RASEHD AL MAKTOUM');

  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const vatAmount = Math.round(cartTotalAED * 0.05);
  const discountAmount = promoApplied ? Math.round(cartTotalAED * 0.1) : 0;
  const shippingFee = deliveryMethod === 'Express 24h Delivery' ? 150 : 0;
  const grandTotal = cartTotalAED + vatAmount + shippingFee - discountAmount;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'LUXURY10' || promoCode.trim().toUpperCase() === 'ARTWOOL') {
      setPromoApplied(true);
    } else {
      alert('Valid promo codes: LUXURY10, ARTWOOL');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newOrd = submitNewOrder({
        customerName: fullName,
        customerEmail: email,
        customerPhone: mobile,
        deliveryMethod,
        paymentMethod,
        totalAED: grandTotal,
        subtotalAED: cartTotalAED,
        vatAED: vatAmount,
        shippingFeeAED: shippingFee,
        shippingAddress: {
          id: `addr-${Date.now()}`,
          title: 'Primary Villa Residence',
          fullName,
          mobile,
          addressLine,
          city: emirate,
          area: 'Emirates Hills',
          country: 'United Arab Emirates'
        }
      });

      // Send confirmation email receipt via utility
      const emailReceipt = sendOrderConfirmationEmail(newOrd);
      console.log('Dispatched order email receipt:', emailReceipt);

      setCreatedOrder(newOrd);
      clearCart();
      setIsSubmitting(false);
    }, 1000);
  };

  if (createdOrder) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 font-sans animate-fadeIn">
        <div className="bg-white rounded-3xl border border-stone-200 p-8 md:p-12 text-center space-y-6 shadow-xl">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              Payment Confirmed & Verified
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-900">
              Thank You for Your Order!
            </h2>
            <p className="text-sm text-stone-600 max-w-lg mx-auto">
              Dear <strong className="text-stone-900">{createdOrder.customerName}</strong>, your luxury carpet order has been booked and dispatched to our Dubai Logistics Centre.
            </p>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 max-w-lg mx-auto text-left text-xs space-y-3 font-sans">
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-stone-500 font-medium">Order Reference #:</span>
              <span className="font-mono font-bold text-amber-900 text-sm">{createdOrder.orderNumber}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-stone-500 font-medium">Tracking Number:</span>
              <span className="font-mono font-bold text-emerald-700">{createdOrder.trackingNumber}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-stone-500 font-medium">Email Confirmation:</span>
              <span className="font-bold text-stone-900">{createdOrder.customerEmail}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-stone-500 font-medium">Delivery Address:</span>
              <span className="font-bold text-stone-900 truncate max-w-[220px]">{createdOrder.deliveryAddress}</span>
            </div>
            <div className="flex justify-between border-b border-stone-200 pb-2">
              <span className="text-stone-500 font-medium">Payment Gateway:</span>
              <span className="font-bold text-stone-900">{createdOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between pt-1 font-serif text-base font-bold text-stone-900">
              <span>Total Amount Paid:</span>
              <span className="text-amber-800">{formatPrice(createdOrder.totalAED)}</span>
            </div>
          </div>

          <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl max-w-lg mx-auto text-xs text-amber-900 flex items-center gap-3">
            <Mail className="w-5 h-5 text-amber-700 flex-shrink-0" />
            <p className="text-left">
              An official tax invoice and PDF confirmation email have been sent to <strong>{createdOrder.customerEmail}</strong> via our automated notification server.
            </p>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button
              onClick={onBackToStore}
              className="px-8 py-3.5 bg-stone-900 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-lg transition-all cursor-pointer"
            >
              Return to Catalog
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 font-sans space-y-8 animate-fadeIn">
      
      {/* HEADER & BREADCRUMB */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToStore}
            className="p-2 bg-white hover:bg-stone-100 text-stone-700 rounded-xl border border-stone-300 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-amber-700 rtl:rotate-180" />
            <span>{language === 'ar' ? 'متابعة التسوق' : 'Continue Shopping'}</span>
          </button>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              {t('checkoutTitle', language)}
            </h1>
            <p className="text-xs text-stone-500">
              {language === 'ar' ? 'شركة آرت وول كربت • معالجة الطلبات المشفرة والأمنة 100%' : 'Art Wool Carpet • 256-Bit SSL Encrypted Order Processing'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{language === 'ar' ? 'ضمان التوصيل الفاخر' : 'White-Glove Guarantee'}</span>
        </div>
      </div>

      {/* CHECKOUT LAYOUT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: FORM SECTIONS (8 COLS) */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          
          {/* STEP 1: CUSTOMER & DELIVERY ADDRESS */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-sm">
                1
              </div>
              <h3 className="font-serif font-bold text-stone-900 text-base">
                Customer & Shipping Details
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1">Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 pl-9 outline-none font-medium focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Email Address (For Tax Receipt) *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 pl-9 outline-none font-medium focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Mobile / WhatsApp Number *</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 pl-9 outline-none font-medium focus:border-amber-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">Emirate / City *</label>
                <select
                  value={emirate}
                  onChange={(e) => setEmirate(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-bold text-stone-800"
                >
                  <option value="Dubai">Dubai</option>
                  <option value="Abu Dhabi">Abu Dhabi</option>
                  <option value="Sharjah">Sharjah</option>
                  <option value="Ajman">Ajman</option>
                  <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                  <option value="Fujairah">Fujairah</option>
                  <option value="Riyadh (KSA Export)">Riyadh (KSA Export)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-stone-700 font-bold mb-1">Villa / Apartment / Street Address *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={addressLine}
                    onChange={(e) => setAddressLine(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 pl-9 outline-none font-medium focus:border-amber-600"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-stone-600 font-medium mb-1">Delivery Notes / Concierge Instructions</label>
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Gate passcode, floor number, or delivery time preference..."
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none"
                />
              </div>
            </div>
          </div>

          {/* STEP 2: DELIVERY METHOD */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center gap-3 border-b border-stone-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-sm">
                2
              </div>
              <h3 className="font-serif font-bold text-stone-900 text-base">
                Delivery & Unrolling Service
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              {[
                {
                  id: 'White-Glove Delivery & Assembly',
                  title: 'Complimentary White-Glove Unrolling & Placement',
                  desc: 'Includes placement under dining tables/sofas & anti-slip padding setup.',
                  price: 'FREE'
                },
                {
                  id: 'Express 24h Delivery',
                  title: 'Express 24-Hour Courier Dispatch',
                  desc: 'Guaranteed delivery within 24 hours across UAE.',
                  price: '+AED 150'
                },
                {
                  id: 'Showroom Pickup',
                  title: 'Dubai Showroom Self-Pickup (Al Quoz 3)',
                  desc: 'Ready for pickup within 2 hours with assistance loading into vehicle.',
                  price: 'FREE'
                }
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start justify-between p-3.5 rounded-2xl border cursor-pointer transition-all ${
                    deliveryMethod === opt.id
                      ? 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-500/20'
                      : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === opt.id}
                      onChange={() => setDeliveryMethod(opt.id as any)}
                      className="mt-0.5 accent-amber-600"
                    />
                    <div>
                      <p className="font-bold text-stone-900">{opt.title}</p>
                      <p className="text-[11px] text-stone-500">{opt.desc}</p>
                    </div>
                  </div>
                  <span className="font-bold font-mono text-amber-900">{opt.price}</span>
                </label>
              ))}
            </div>
          </div>

          {/* STEP 3: PAYMENT OPTIONS */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 font-bold flex items-center justify-center text-sm">
                  3
                </div>
                <h3 className="font-serif font-bold text-stone-900 text-base">
                  Payment Method
                </h3>
              </div>
              <span className="text-[10px] bg-stone-100 text-stone-600 font-bold px-2.5 py-1 rounded-full border border-stone-200">
                🔒 256-Bit SSL Encrypted
              </span>
            </div>

            {/* PAYMENT CHOICE TABS */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {[
                { id: 'Credit / Debit Card', label: 'Credit Card', icon: '💳' },
                { id: 'Apple Pay', label: 'Apple Pay', icon: '🍎' },
                { id: 'Bank Transfer (IBAN)', label: 'UAE Bank IBAN', icon: '🏦' },
                { id: 'Cash on Delivery (COD)', label: 'Cash / Card COD', icon: '💵' }
              ].map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id as any)}
                  className={`p-3 rounded-2xl border text-center font-bold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    paymentMethod === pm.id
                      ? 'bg-amber-800 text-white border-amber-800 shadow-md'
                      : 'bg-stone-50 text-stone-700 hover:bg-stone-100 border-stone-200'
                  }`}
                >
                  <span className="text-base">{pm.icon}</span>
                  <span className="text-[11px] leading-tight">{pm.label}</span>
                </button>
              ))}
            </div>

            {/* CONDITIONAL PAYMENT DETAILS */}
            {paymentMethod === 'Credit / Debit Card' && (
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3 text-xs animate-fadeIn">
                <div className="flex justify-between items-center text-stone-500 text-[11px]">
                  <span>Merchant: <strong>{paymentConfig.stripe.merchantName}</strong></span>
                  <div className="flex gap-1 font-mono font-bold text-stone-700">VISA • MC • AMEX</div>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">Card Number *</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-white border border-stone-300 rounded-xl p-2.5 font-mono text-stone-900 outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="block text-stone-700 font-semibold mb-1">Cardholder Name *</label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full bg-white border border-stone-300 rounded-xl p-2.5 uppercase font-medium text-stone-900 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">Expiry / CVC *</label>
                    <div className="flex gap-1">
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-1/2 bg-white border border-stone-300 rounded-xl p-2.5 font-mono text-center outline-none"
                      />
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="CVC"
                        className="w-1/2 bg-white border border-stone-300 rounded-xl p-2.5 font-mono text-center outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'Apple Pay' && (
              <div className="bg-black text-white p-5 rounded-2xl border border-stone-800 text-center space-y-2 animate-fadeIn">
                <p className="font-serif text-lg font-bold flex items-center justify-center gap-2">
                  <span> Pay Express Touch ID / Face ID</span>
                </p>
                <p className="text-xs text-stone-400">
                  Instant biometric confirmation via {paymentConfig.stripe.merchantName}.
                </p>
              </div>
            )}

            {paymentMethod === 'Bank Transfer (IBAN)' && (
              <div className="bg-amber-50 text-amber-950 p-5 rounded-2xl border border-amber-300 text-xs space-y-3 animate-fadeIn">
                <div className="flex items-center gap-2 font-bold text-sm text-amber-900">
                  <Building2 className="w-5 h-5 text-amber-700" />
                  <span>Direct UAE Corporate Bank Remittance</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white/80 p-3 rounded-xl border border-amber-200/60 font-mono text-[11px]">
                  <div><span className="text-stone-500">Beneficiary:</span> <strong>{paymentConfig.bankTransfer.beneficiaryName}</strong></div>
                  <div><span className="text-stone-500">Bank:</span> <strong>{paymentConfig.bankTransfer.bankName}</strong></div>
                  <div><span className="text-stone-500">Account #:</span> <strong>{paymentConfig.bankTransfer.accountNumber}</strong></div>
                  <div><span className="text-stone-500">IBAN:</span> <strong className="text-amber-800">{paymentConfig.bankTransfer.iban}</strong></div>
                  <div><span className="text-stone-500">SWIFT Code:</span> <strong>{paymentConfig.bankTransfer.swiftCode}</strong></div>
                </div>
                <p className="text-[11px] text-amber-800">
                  {language === 'ar' ? paymentConfig.bankTransfer.instructionsAr : paymentConfig.bankTransfer.instructionsEn}
                </p>
              </div>
            )}

            {paymentMethod === 'Tabby 4x Installments' && (
              <div className="bg-emerald-50 text-emerald-950 p-4 rounded-2xl border border-emerald-200 text-xs space-y-2 animate-fadeIn">
                <p className="font-bold flex items-center justify-center gap-2 text-sm text-emerald-900">
                  ✨ Split into 4 Interest-Free Payments of {formatPrice(Math.round(grandTotal / 4))} / month
                </p>
                <p className="text-[11px] text-emerald-800 text-center">
                  No hidden fees, no interest. First payment due today, remaining 3 billed automatically.
                </p>
              </div>
            )}

            {paymentMethod === 'Cash on Delivery (COD)' && (
              <div className="bg-amber-50 text-amber-950 p-4 rounded-2xl border border-amber-200 text-xs space-y-1 animate-fadeIn">
                <p className="font-bold">💵 Cash on Delivery Available across UAE</p>
                <p className="text-[11px] text-amber-800">
                  Pay our courier team upon inspecting and unrolling your carpet in your residence.
                </p>
              </div>
            )}

            {/* PLACE ORDER SUBMIT BUTTON */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || cart.length === 0}
                className="w-full py-4 bg-amber-700 hover:bg-amber-600 disabled:bg-stone-300 text-white font-serif font-bold text-base rounded-2xl shadow-xl transition-all cursor-pointer flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <span>Processing Encrypted Transaction...</span>
                ) : (
                  <>
                    <Lock className="w-5 h-5 text-amber-300" />
                    <span>Complete Order & Pay {formatPrice(grandTotal)}</span>
                  </>
                )}
              </button>
            </div>

          </div>

        </form>

        {/* RIGHT COLUMN: ORDER SUMMARY SIDEBAR (5 COLS) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-6 sticky top-24">
            
            <div className="flex justify-between items-center border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-amber-700" />
                <h3 className="font-serif font-bold text-stone-900 text-lg">Order Summary</h3>
              </div>
              <span className="bg-stone-100 text-stone-800 font-mono font-bold text-xs px-2.5 py-1 rounded-full">
                {cart.length} Items
              </span>
            </div>

            {/* CART ITEMS LIST */}
            <div className="space-y-3 max-h-80 overflow-y-auto divide-y divide-stone-100 pr-1">
              {cart.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product?.images?.[0] || 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=200&q=80'}
                      alt={item.product?.name}
                      className="w-14 h-14 rounded-xl object-cover border border-stone-200"
                    />
                    <div>
                      <p className="font-bold text-stone-900 line-clamp-1">{item.product?.name || 'Carpet'}</p>
                      <p className="text-[11px] text-stone-500">
                        Size: <span className="font-mono text-stone-700">{item.selectedSize.label}</span>
                      </p>
                      <p className="text-[11px] text-stone-500">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-bold text-stone-900 font-mono">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* PROMO CODE BOX */}
            <form onSubmit={handleApplyPromo} className="border-t border-stone-100 pt-4 flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (e.g. LUXURY10)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 text-xs uppercase font-mono outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800"
              >
                Apply
              </button>
            </form>

            {promoApplied && (
              <p className="text-[11px] text-emerald-700 font-bold bg-emerald-50 p-2 rounded-xl border border-emerald-200">
                ✓ 10% VIP Promo Discount Applied!
              </p>
            )}

            {/* PRICE BREAKDOWN TABLE */}
            <div className="border-t border-stone-100 pt-4 space-y-2 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal ({cart.length} items):</span>
                <span className="font-mono font-bold text-stone-900">{formatPrice(cartTotalAED)}</span>
              </div>

              {promoApplied && (
                <div className="flex justify-between text-emerald-700 font-bold">
                  <span>VIP Promo Discount (10%):</span>
                  <span className="font-mono">-{formatPrice(discountAmount)}</span>
                </div>
              )}

              <div className="flex justify-between text-stone-600">
                <span>VAT (5% UAE Statutory):</span>
                <span className="font-mono font-bold text-stone-900">{formatPrice(vatAmount)}</span>
              </div>

              <div className="flex justify-between text-stone-600">
                <span>Shipping & Unrolling Service:</span>
                <span className="font-mono font-bold text-stone-900">
                  {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                </span>
              </div>

              <div className="border-t border-stone-200 pt-3 flex justify-between items-center text-sm">
                <span className="font-serif font-bold text-stone-900">Grand Total:</span>
                <span className="font-serif text-2xl font-bold text-amber-900">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            <div className="bg-amber-50/80 p-3.5 rounded-2xl border border-amber-200 text-[11px] text-stone-700 space-y-1">
              <p className="font-bold text-amber-900">✨ Art Wool Customer Care Promise</p>
              <p>30-Day Certificate of Authenticity & Hand-Knotted Origin Stamp Included with Delivery.</p>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
