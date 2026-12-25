import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  Building2,
  DollarSign,
  ShieldCheck,
  Check,
  AlertCircle,
  Save,
  RefreshCw,
  Zap,
  Lock,
  Globe,
  Database,
  Smartphone,
  Copy,
  Terminal,
  Server,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { PaymentGatewayConfig } from '../../types';

export const PaymentGatewayManager: React.FC = () => {
  const { paymentConfig, updatePaymentConfig, addAuditLog, addOrder, setActiveAdminTab } = useAdmin();
  const { formatPrice } = useStore();

  const [activeTab, setActiveTab] = useState<'stripe' | 'telr_ziina' | 'bank' | 'cod' | 'settlement' | 'mysql_sync'>('stripe');
  const [localConfig, setLocalConfig] = useState<PaymentGatewayConfig>(paymentConfig);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState<string | null>(null);

  // Gateway Tester State
  const [testAmountAED, setTestAmountAED] = useState(250);
  const [testCardNumber, setTestCardNumber] = useState('4532 8891 0023 8892');
  const [threeDSMode, setThreeDSMode] = useState<'challenge' | 'frictionless' | 'decline_funds' | 'decline_risk'>('challenge');
  const [show3DSModal, setShow3DSModal] = useState(false);
  const [otpInput, setOtpInput] = useState('123456');
  const [isVerifyingOTP, setIsVerifyingOTP] = useState(false);

  const [isTestingGateway, setIsTestingGateway] = useState(false);
  const [testLog, setTestLog] = useState<{
    success: boolean;
    message: string;
    txnId?: string;
    feeAED?: number;
    netAED?: number;
    riskScore?: number;
    threeDSStatus?: string;
    cardBrand?: string;
    time: string;
  } | null>(null);

  // Webhooks & Settlement state
  const [webhookLogs, setWebhookLogs] = useState<any[]>([]);
  const [selectedWebhookLog, setSelectedWebhookLog] = useState<any | null>(null);
  const [settlementData, setSettlementData] = useState<any | null>(null);

  useEffect(() => {
    fetchWebhookLogs();
    fetchSettlementLedger();
  }, []);

  const fetchWebhookLogs = async () => {
    try {
      const res = await fetch('/api/webhooks/logs');
      const data = await res.json();
      if (data.success) setWebhookLogs(data.logs || []);
    } catch (e) {}
  };

  const fetchSettlementLedger = async () => {
    try {
      const res = await fetch('/api/settlements/ledger');
      const data = await res.json();
      if (data.success) setSettlementData(data);
    } catch (e) {}
  };

  const detectCardBrand = (cardNum: string) => {
    const clean = cardNum.replace(/\D/g, '');
    if (clean.startsWith('4')) return { brand: 'Visa Secure', icon: '💳' };
    if (clean.startsWith('5') || clean.startsWith('2')) return { brand: 'Mastercard ID Check', icon: '🔴🟡' };
    if (clean.startsWith('3')) return { brand: 'AMEX SafeKey', icon: '🟦' };
    return { brand: 'UAE Debit / Visa', icon: '💳' };
  };

  const handleSaveAll = async () => {
    setIsSaving(true);
    setSaveSuccessMsg(null);

    try {
      await updatePaymentConfig(localConfig);
      addAuditLog('Updated Payment Gateways & Account Credentials', `Configured Stripe (${localConfig.stripe.mode}), Bank IBAN (${localConfig.bankTransfer.iban}), COD Limit AED ${localConfig.cashOnDelivery.maxLimitAED}`);
      setSaveSuccessMsg('Payment credentials and account details successfully saved and synced with MySQL database!');
      setTimeout(() => setSaveSuccessMsg(null), 4000);
    } catch (err) {
      alert('Error updating payment gateway configuration.');
    } finally {
      setIsSaving(false);
    }
  };

  const executePaymentAPI = async (mode = threeDSMode) => {
    setIsTestingGateway(true);
    setTestLog(null);

    try {
      const cardInfo = detectCardBrand(testCardNumber);
      const res = await fetch('/api/orders/process-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: `TEST-ORD-${Date.now()}`,
          paymentMethod: 'Credit Card',
          amountAED: testAmountAED,
          cardDetails: testCardNumber,
          threeDSSimulationMode: mode,
          customerInfo: { name: 'Admin Gateway Test', email: 'accounts@artwoolcarpet.ae' }
        })
      });

      const data = await res.json();
      if (data.success) {
        const testOrderNumber = `TEST-AWC-${Math.floor(1000 + Math.random() * 9000)}`;
        addOrder({
          orderNumber: testOrderNumber,
          customerName: 'Admin Gateway Tester',
          customerEmail: 'accounts@artwoolcarpet.ae',
          customerPhone: '+971 50 407 8652',
          deliveryMethod: 'Express',
          paymentMethod: 'Credit Card',
          paymentStatus: 'Paid',
          orderStatus: 'Confirmed',
          totalAED: testAmountAED,
          subtotalAED: testAmountAED,
          taxAED: Math.round(testAmountAED * 0.05),
          paymentDetails: {
            transactionId: data.transactionId,
            gatewayUsed: data.gatewayUsed,
            merchantAccount: data.merchantAccount,
            cardBrand: data.cardBrand,
            lastFourDigits: data.lastFourDigits,
            threeDSecureStatus: data.threeDSStatus,
            riskScore: data.riskScore,
            gatewayFeeAED: data.gatewayFeeAED,
            netPayoutAED: data.netPayoutAED,
            vatAmountAED: data.vatAmountAED,
            receiptNumber: data.receiptNumber,
            webhookDelivered: true
          }
        });

        addAuditLog('Payment Gateway Test Authorized', `Test Txn ${data.transactionId} for AED ${testAmountAED} approved via ${data.merchantAccount}. 3DS: ${data.threeDSStatus}.`);

        setTestLog({
          success: true,
          message: `Authorization Approved! Merchant: ${data.merchantAccount}. Order #${testOrderNumber} logged with Txn ID: ${data.transactionId}. 3DS: ${data.threeDSStatus}. Fee: AED ${data.gatewayFeeAED}. Net: AED ${data.netPayoutAED}.`,
          txnId: data.transactionId,
          feeAED: data.gatewayFeeAED,
          netAED: data.netPayoutAED,
          riskScore: data.riskScore,
          threeDSStatus: data.threeDSStatus,
          cardBrand: data.cardBrand,
          time: new Date().toLocaleTimeString()
        });

        fetchWebhookLogs();
        fetchSettlementLedger();
      } else {
        setTestLog({
          success: false,
          message: data.message || 'Gateway Test Failed',
          riskScore: data.riskScore || 85,
          threeDSStatus: data.threeDSStatus || 'FAILED',
          time: new Date().toLocaleTimeString()
        });
      }
    } catch (err) {
      setTestLog({
        success: false,
        message: 'Network / Gateway Server Error',
        time: new Date().toLocaleTimeString()
      });
    } finally {
      setIsTestingGateway(false);
      setShow3DSModal(false);
      setIsVerifyingOTP(false);
    }
  };

  const handleRunGatewayTest = () => {
    if (!testAmountAED || testAmountAED <= 0) {
      alert('Please enter a valid test transaction amount (AED).');
      return;
    }
    if (!testCardNumber || testCardNumber.trim().length < 4) {
      alert('Please enter test card details for validation.');
      return;
    }

    if (threeDSMode === 'challenge') {
      setShow3DSModal(true);
    } else {
      executePaymentAPI(threeDSMode);
    }
  };

  const handleSimulateCustomWebhook = async (eventType: string) => {
    try {
      const res = await fetch('/api/webhooks/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventType, amountAED: testAmountAED })
      });
      const data = await res.json();
      if (data.success) {
        fetchWebhookLogs();
      }
    } catch (e) {}
  };

  return (
    <div className="space-y-6 animate-fadeIn font-sans pb-12">
      
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-stone-900 via-amber-950 to-stone-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-800/30 flex flex-wrap justify-between items-center gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 bg-amber-950/80 border border-amber-600/40 px-3 py-1 rounded-full flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>UAE Merchant Account & Payment Gateways</span>
            </span>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-300 bg-emerald-950/80 border border-emerald-600/40 px-3 py-1 rounded-full flex items-center gap-1">
              <Database className="w-3 h-3 text-emerald-400" />
              <span>Connected to MySQL Table `payment_gateways`</span>
            </span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold">
            Payment Integration & Account Configuration
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Configure Stripe UAE, Telr, Direct Bank Transfer IBAN, and Cash/Card on Delivery. All transactions process into your designated UAE merchant bank account in Dirhams (AED).
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          disabled={isSaving}
          className="px-6 py-3.5 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-2 border border-amber-500/40 disabled:opacity-50"
        >
          {isSaving ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>{isSaving ? 'Saving to MySQL...' : 'Save Payment Credentials'}</span>
        </button>
      </div>

      {saveSuccessMsg && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 p-4 rounded-2xl flex items-center gap-3 text-xs font-bold shadow-sm animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <span>{saveSuccessMsg}</span>
        </div>
      )}

      {/* TABS NAVIGATION */}
      <div className="bg-white p-2 rounded-2xl border border-stone-200 shadow-xs flex flex-wrap gap-1.5 text-xs font-bold">
        <button
          onClick={() => setActiveTab('stripe')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'stripe' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <CreditCard className="w-4 h-4" />
          <span>Stripe UAE / Credit Cards</span>
          {localConfig.stripe.enabled ? (
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          ) : (
            <span className="w-2 h-2 rounded-full bg-stone-300"></span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('telr_ziina')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'telr_ziina' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Telr & Ziina UAE</span>
        </button>

        <button
          onClick={() => setActiveTab('bank')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'bank' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Direct Bank IBAN Transfer</span>
          {localConfig.bankTransfer.enabled && <span className="w-2 h-2 rounded-full bg-emerald-400"></span>}
        </button>

        <button
          onClick={() => setActiveTab('cod')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'cod' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <DollarSign className="w-4 h-4" />
          <span>Cash / Card on Delivery</span>
        </button>

        <button
          onClick={() => setActiveTab('settlement')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'settlement' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Settlements & VAT (5%)</span>
        </button>

        <button
          onClick={() => setActiveTab('mysql_sync')}
          className={`px-4 py-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2 ${
            activeTab === 'mysql_sync' ? 'bg-amber-600 text-white shadow-md' : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>MySQL DB Schema & Live Tester</span>
        </button>
      </div>

      {/* TAB 1: STRIPE UAE INTEGRATION */}
      {activeTab === 'stripe' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Stripe UAE & Global Credit/Debit Card Integration</h2>
                <p className="text-xs text-stone-500">Accept Visa, Mastercard, AMEX, Apple Pay, and Google Pay directly into your UAE bank account.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-stone-50 p-2 rounded-2xl border border-stone-200">
              <span className="text-xs font-bold text-stone-700">Enable Stripe Gateway:</span>
              <button
                type="button"
                onClick={() => setLocalConfig({
                  ...localConfig,
                  stripe: { ...localConfig.stripe, enabled: !localConfig.stripe.enabled }
                })}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                  localConfig.stripe.enabled ? 'bg-emerald-600' : 'bg-stone-300'
                }`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localConfig.stripe.enabled ? 'translate-x-6' : 'translate-x-1'
                }`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Merchant Details */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">Merchant Account Name</label>
                <input
                  type="text"
                  value={localConfig.stripe.merchantName}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    stripe: { ...localConfig.stripe, merchantName: e.target.value }
                  })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-xs font-medium focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="e.g. Art Wool Carpet LLC (Dubai)"
                />
                <p className="text-[10px] text-stone-500">This name appears on the customer's credit card billing statement.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">Stripe Account ID</label>
                <input
                  type="text"
                  value={localConfig.stripe.accountId}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    stripe: { ...localConfig.stripe, accountId: e.target.value }
                  })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-xs font-mono focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="acct_1..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">Gateway Environment Mode</label>
                <div className="flex items-center gap-3">
                  <label className={`flex-1 p-3 rounded-2xl border cursor-pointer flex items-center justify-between text-xs font-bold transition-all ${
                    localConfig.stripe.mode === 'test' ? 'border-amber-600 bg-amber-50/60 text-amber-900' : 'border-stone-200 text-stone-600'
                  }`}>
                    <span className="flex items-center gap-2">
                      <Terminal className="w-4 h-4 text-amber-700" /> Sandbox / Test Mode
                    </span>
                    <input
                      type="radio"
                      name="stripe_mode"
                      checked={localConfig.stripe.mode === 'test'}
                      onChange={() => setLocalConfig({
                        ...localConfig,
                        stripe: { ...localConfig.stripe, mode: 'test' }
                      })}
                      className="accent-amber-700"
                    />
                  </label>

                  <label className={`flex-1 p-3 rounded-2xl border cursor-pointer flex items-center justify-between text-xs font-bold transition-all ${
                    localConfig.stripe.mode === 'live' ? 'border-emerald-600 bg-emerald-50/60 text-emerald-900' : 'border-stone-200 text-stone-600'
                  }`}>
                    <span className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-emerald-600" /> Production Live
                    </span>
                    <input
                      type="radio"
                      name="stripe_mode"
                      checked={localConfig.stripe.mode === 'live'}
                      onChange={() => setLocalConfig({
                        ...localConfig,
                        stripe: { ...localConfig.stripe, mode: 'live' }
                      })}
                      className="accent-emerald-600"
                    />
                  </label>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-bold text-amber-900">
                  <Lock className="w-4 h-4 text-amber-700" />
                  <span>Currency & UAE Dirham (AED) Lock</span>
                </div>
                <p className="text-stone-600 text-[11px] leading-relaxed">
                  All transactions are locked to <strong>AED (Dirhams)</strong> to comply with Central Bank of UAE regulations. Multi-currency conversion for foreign cards (USD, EUR, GBP, SAR) is automatically settled into AED.
                </p>
              </div>
            </div>

            {/* API Keys */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider flex justify-between">
                  <span>Stripe Publishable Key</span>
                  <span className="text-stone-400 font-mono text-[10px]">pk_live_ / pk_test_</span>
                </label>
                <input
                  type="text"
                  value={localConfig.stripe.publishableKey}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    stripe: { ...localConfig.stripe, publishableKey: e.target.value }
                  })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-xs font-mono focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="pk_test_..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider flex justify-between">
                  <span>Stripe Secret Key</span>
                  <span className="text-stone-400 font-mono text-[10px]">sk_live_ / sk_test_</span>
                </label>
                <input
                  type="password"
                  value={localConfig.stripe.secretKey}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    stripe: { ...localConfig.stripe, secretKey: e.target.value }
                  })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-xs font-mono focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="sk_test_..."
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-stone-900 uppercase tracking-wider">Webhook Signing Secret</label>
                <input
                  type="text"
                  value={localConfig.stripe.webhookSecret}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    stripe: { ...localConfig.stripe, webhookSecret: e.target.value }
                  })}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 text-xs font-mono focus:ring-2 focus:ring-amber-500 outline-none"
                  placeholder="whsec_..."
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-stone-800">
                  <input
                    type="checkbox"
                    checked={localConfig.stripe.enableApplePay}
                    onChange={(e) => setLocalConfig({
                      ...localConfig,
                      stripe: { ...localConfig.stripe, enableApplePay: e.target.checked }
                    })}
                    className="rounded text-amber-600 cursor-pointer"
                  />
                  <span>Enable Apple Pay Button</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-stone-800">
                  <input
                    type="checkbox"
                    checked={localConfig.stripe.enableGooglePay}
                    onChange={(e) => setLocalConfig({
                      ...localConfig,
                      stripe: { ...localConfig.stripe, enableGooglePay: e.target.checked }
                    })}
                    className="rounded text-amber-600 cursor-pointer"
                  />
                  <span>Enable Google Pay</span>
                </label>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 2: TELR & ZIINA UAE GATEWAYS */}
      {activeTab === 'telr_ziina' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Telr */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-amber-700" />
                <h3 className="font-serif font-bold text-stone-900 text-base">Telr UAE Payment Gateway</h3>
              </div>
              <input
                type="checkbox"
                checked={localConfig.telr.enabled}
                onChange={(e) => setLocalConfig({
                  ...localConfig,
                  telr: { ...localConfig.telr, enabled: e.target.checked }
                })}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-stone-900">Telr Store ID</label>
                <input
                  type="text"
                  value={localConfig.telr.storeId}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    telr: { ...localConfig.telr, storeId: e.target.value }
                  })}
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                  placeholder="28194"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900">Telr Authentication Key</label>
                <input
                  type="password"
                  value={localConfig.telr.authKey}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    telr: { ...localConfig.telr, authKey: e.target.value }
                  })}
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                />
              </div>
            </div>
          </div>

          {/* Ziina */}
          <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-stone-100">
              <div className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-amber-700" />
                <h3 className="font-serif font-bold text-stone-900 text-base">Ziina & Tabby Pay UAE</h3>
              </div>
              <input
                type="checkbox"
                checked={localConfig.ziina.enabled}
                onChange={(e) => setLocalConfig({
                  ...localConfig,
                  ziina: { ...localConfig.ziina, enabled: e.target.checked }
                })}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-stone-900">Ziina Public Token</label>
                <input
                  type="text"
                  value={localConfig.ziina.publicToken}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    ziina: { ...localConfig.ziina, publicToken: e.target.value }
                  })}
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900">Ziina Secret API Key</label>
                <input
                  type="password"
                  value={localConfig.ziina.apiKey}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    ziina: { ...localConfig.ziina, apiKey: e.target.value }
                  })}
                  className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DIRECT BANK IBAN TRANSFER */}
      {activeTab === 'bank' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">UAE Direct Bank IBAN Remittance Configuration</h2>
                <p className="text-xs text-stone-500">Provide official UAE corporate bank account details for B2B wholesale buyers, hotel projects, and villa orders.</p>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-stone-50 px-3 py-2 rounded-2xl border border-stone-200 text-xs font-bold">
              <span>Enable Bank Transfer Option:</span>
              <input
                type="checkbox"
                checked={localConfig.bankTransfer.enabled}
                onChange={(e) => setLocalConfig({
                  ...localConfig,
                  bankTransfer: { ...localConfig.bankTransfer, enabled: e.target.checked }
                })}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            
            <div className="space-y-4">
              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Beneficiary Corporate Account Name</label>
                <input
                  type="text"
                  value={localConfig.bankTransfer.beneficiaryName}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, beneficiaryName: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-bold text-stone-900"
                  placeholder="Art Wool Carpet LLC"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Bank Name & Region</label>
                <input
                  type="text"
                  value={localConfig.bankTransfer.bankName}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, bankName: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50"
                  placeholder="Emirates NBD Bank (Dubai)"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Account Number</label>
                <input
                  type="text"
                  value={localConfig.bankTransfer.accountNumber}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, accountNumber: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">UAE IBAN Number (International Bank Account Number)</label>
                <input
                  type="text"
                  value={localConfig.bankTransfer.iban}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, iban: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-mono font-bold text-amber-900"
                  placeholder="AE4503300000001014829100021"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">SWIFT / BIC Code</label>
                <input
                  type="text"
                  value={localConfig.bankTransfer.swiftCode}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, swiftCode: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-mono"
                  placeholder="EBILAEADXXX"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Customer Instructions (English)</label>
                <textarea
                  rows={2}
                  value={localConfig.bankTransfer.instructionsEn}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, instructionsEn: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Customer Instructions (Arabic)</label>
                <textarea
                  rows={2}
                  dir="rtl"
                  value={localConfig.bankTransfer.instructionsAr}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    bankTransfer: { ...localConfig.bankTransfer, instructionsAr: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50"
                />
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB 4: CASH / CARD ON DELIVERY */}
      {activeTab === 'cod' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Cash on Delivery & Mobile POS Card Swiper</h2>
                <p className="text-xs text-stone-500">Configure UAE delivery team payment acceptance options for villa deliveries.</p>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer bg-stone-50 px-3 py-2 rounded-2xl border border-stone-200 text-xs font-bold">
              <span>Enable COD:</span>
              <input
                type="checkbox"
                checked={localConfig.cashOnDelivery.enabled}
                onChange={(e) => setLocalConfig({
                  ...localConfig,
                  cashOnDelivery: { ...localConfig.cashOnDelivery, enabled: e.target.checked }
                })}
                className="w-4 h-4 accent-amber-600 cursor-pointer"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-4">
              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Maximum Order Amount Allowed for COD (AED)</label>
                <input
                  type="number"
                  value={localConfig.cashOnDelivery.maxLimitAED}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    cashOnDelivery: { ...localConfig.cashOnDelivery, maxLimitAED: Number(e.target.value) }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-bold text-stone-900"
                />
                <p className="text-[10px] text-stone-500 mt-1">Orders exceeding AED {localConfig.cashOnDelivery.maxLimitAED.toLocaleString()} require advance card or bank transfer payment.</p>
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">COD Delivery Surcharge (AED)</label>
                <input
                  type="number"
                  value={localConfig.cashOnDelivery.surchargeAED}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    cashOnDelivery: { ...localConfig.cashOnDelivery, surchargeAED: Number(e.target.value) }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50"
                  placeholder="0 for free COD"
                />
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-900">
                <input
                  type="checkbox"
                  checked={localConfig.cashOnDelivery.requirePhoneVerification}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    cashOnDelivery: { ...localConfig.cashOnDelivery, requirePhoneVerification: e.target.checked }
                  })}
                  className="rounded text-amber-600 cursor-pointer"
                />
                <span>Require UAE Phone Number Verification via SMS OTP before COD Checkout</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-900">
                <input
                  type="checkbox"
                  checked={localConfig.cashOnDelivery.allowCardOnDelivery}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    cashOnDelivery: { ...localConfig.cashOnDelivery, allowCardOnDelivery: e.target.checked }
                  })}
                  className="rounded text-amber-600 cursor-pointer"
                />
                <span>Equip Delivery Drivers with Wireless POS Card Swipers (Card on Delivery)</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SETTLEMENTS & TAX RECEIPTS */}
      {activeTab === 'settlement' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Merchant Account Settlement & UAE 5% VAT Tax Settings</h2>
                <p className="text-xs text-stone-500">Automated payout scheduling, processing fee ledger, and official UAE VAT tax invoice receipts.</p>
              </div>
            </div>
            <button
              onClick={fetchSettlementLedger}
              className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Ledger</span>
            </button>
          </div>

          {/* LEDGER SUMMARY STAT CARDS */}
          {settlementData && settlementData.summary && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-sans">
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-200/80">
                <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Gross Volume (AED)</p>
                <p className="text-xl font-extrabold text-amber-950 mt-1">AED {settlementData.summary.grossVolumeAED?.toLocaleString()}</p>
                <p className="text-[10px] text-amber-700 mt-1">{settlementData.summary.totalTransactions} Total Charge(s)</p>
              </div>

              <div className="p-4 bg-red-50/60 rounded-2xl border border-red-200/80">
                <p className="text-[10px] font-bold text-red-800 uppercase tracking-wider">Gateway Fees (2.9% + AED 1)</p>
                <p className="text-xl font-extrabold text-red-950 mt-1">AED {settlementData.summary.totalFeesAED?.toLocaleString()}</p>
                <p className="text-[10px] text-red-700 mt-1">Net Processing Deduction</p>
              </div>

              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200/80">
                <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Net Merchant Payout</p>
                <p className="text-xl font-extrabold text-emerald-950 mt-1">AED {settlementData.summary.netPayoutsAED?.toLocaleString()}</p>
                <p className="text-[10px] text-emerald-700 mt-1">Scheduled Payout: {settlementData.summary.nextPayoutDate}</p>
              </div>

              <div className="p-4 bg-stone-100 rounded-2xl border border-stone-200">
                <p className="text-[10px] font-bold text-stone-700 uppercase tracking-wider">5% UAE VAT Collected</p>
                <p className="text-xl font-extrabold text-stone-900 mt-1">AED {settlementData.summary.totalVatAED?.toLocaleString()}</p>
                <p className="text-[10px] text-stone-500 mt-1">TRN: 100293848100003</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-4">
              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Bank Payout Schedule</label>
                <select
                  value={localConfig.general.payoutSchedule}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    general: { ...localConfig.general, payoutSchedule: e.target.value as any }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-bold"
                >
                  <option value="Daily">Daily Settlement (Recommended)</option>
                  <option value="Weekly">Weekly Settlement (Every Sunday)</option>
                  <option value="Monthly">Monthly Settlement (1st of month)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">Payout Notification Email</label>
                <input
                  type="email"
                  value={localConfig.general.notifyEmailOnPayout}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    general: { ...localConfig.general, notifyEmailOnPayout: e.target.value }
                  })}
                  className="w-full mt-1 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 font-medium"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="font-bold text-stone-900 uppercase tracking-wider">UAE Federal Tax Authority (FTA) Standard VAT Rate</label>
                <div className="flex items-center gap-2 mt-1">
                  <input
                    type="number"
                    disabled
                    value={localConfig.general.vatPercentage}
                    className="w-24 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-100 font-bold text-stone-700"
                  />
                  <span className="font-bold text-stone-700">% (Fixed UAE Standard Tax)</span>
                </div>
              </div>

              <label className="flex items-center gap-2 cursor-pointer font-bold text-stone-900 pt-2">
                <input
                  type="checkbox"
                  checked={localConfig.general.autoTaxReceipt}
                  onChange={(e) => setLocalConfig({
                    ...localConfig,
                    general: { ...localConfig.general, autoTaxReceipt: e.target.checked }
                  })}
                  className="rounded text-amber-600 cursor-pointer"
                />
                <span>Automatically Generate PDF Tax Invoice with TRN Number on Every Payment</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ADVANCED 3DS2 SIMULATOR, WEBHOOK STREAM & MYSQL SYNC */}
      {activeTab === 'mysql_sync' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-stone-100">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-amber-50 text-amber-800 rounded-2xl border border-amber-200">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-stone-900">Advanced 3DS2 Gateway Sandbox & Live Webhook Event Stream</h2>
                <p className="text-xs text-stone-500">Test real-time 3DS2 authentication challenges, fraud risk evaluation, and live webhook dispatches.</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* LEFT: Live Sandbox Gateway Tester */}
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 font-bold text-stone-900 text-sm">
                  <Terminal className="w-4 h-4 text-amber-700" />
                  <span>Interactive 3DS2 Payment Authorization Sandbox</span>
                </div>
                <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  Stripe UAE 3DS2 Ready
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-stone-700">3DS2 Security Simulation Mode</label>
                  <select
                    value={threeDSMode}
                    onChange={(e) => setThreeDSMode(e.target.value as any)}
                    className="w-full mt-1 px-3.5 py-2.5 rounded-xl border border-stone-200 bg-white font-bold text-stone-900"
                  >
                    <option value="challenge">🔒 3DS2 Challenge (Interactive SMS OTP Challenge)</option>
                    <option value="frictionless">⚡ Frictionless Auth (Instant Risk Engine Pass)</option>
                    <option value="decline_funds">🚫 Force Card Decline (Insufficient Funds Code 402)</option>
                    <option value="decline_risk">🛡️ Force Fraud Block (Risk Score 88 / High Risk)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-stone-700">Test Amount (AED)</label>
                    <input
                      type="number"
                      value={testAmountAED}
                      onChange={(e) => setTestAmountAED(Number(e.target.value))}
                      className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-white font-mono font-bold text-stone-900"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-stone-700">Card Brand Auto-Detector</label>
                    <div className="mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-amber-50 font-bold text-amber-950 flex items-center justify-between">
                      <span>{detectCardBrand(testCardNumber).brand}</span>
                      <span>{detectCardBrand(testCardNumber).icon}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-stone-700">Test Card Number</label>
                  <input
                    type="text"
                    value={testCardNumber}
                    onChange={(e) => setTestCardNumber(e.target.value)}
                    className="w-full mt-1 px-3.5 py-2 rounded-xl border border-stone-200 bg-white font-mono text-stone-900 font-bold"
                  />
                </div>

                {/* FEE & VAT CALCULATOR BREAKDOWN PREVIEW */}
                <div className="p-3 bg-stone-100 rounded-xl border border-stone-200 space-y-1 text-[11px] font-mono">
                  <div className="flex justify-between">
                    <span className="text-stone-600">Gross Charge:</span>
                    <span className="font-bold">AED {testAmountAED.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-red-700">
                    <span>Gateway Fee (2.9% + 1.00 AED):</span>
                    <span>- AED {(testAmountAED * 0.029 + 1.00).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-amber-800">
                    <span>5% UAE VAT Portion:</span>
                    <span>AED {(testAmountAED * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-800 border-t border-stone-300 pt-1 font-bold">
                    <span>Estimated Net Merchant Settlement:</span>
                    <span>AED {(testAmountAED - (testAmountAED * 0.029 + 1.00)).toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRunGatewayTest}
                  disabled={isTestingGateway}
                  className="w-full py-3 bg-amber-800 hover:bg-amber-700 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isTestingGateway ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 text-amber-300" />}
                  <span>
                    {isTestingGateway
                      ? 'Contacting Payment Gateway...'
                      : threeDSMode === 'challenge'
                      ? 'Launch 3DS2 OTP Challenge Dialog (AED ' + testAmountAED + ')'
                      : 'Run Instant Authorization (AED ' + testAmountAED + ')'}
                  </span>
                </button>

                {testLog && (
                  <div className={`p-4 rounded-xl border text-xs space-y-2.5 ${
                    testLog.success ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-red-50 border-red-300 text-red-950'
                  }`}>
                    <div className="flex justify-between font-bold">
                      <span>{testLog.success ? '✓ Authorization Approved' : '✕ Gateway Declined'}</span>
                      <span className="font-mono text-[10px] text-stone-500">{testLog.time}</span>
                    </div>

                    <p className="leading-relaxed">{testLog.message}</p>

                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono border-t border-stone-200/60 pt-2">
                      <div>
                        <span className="text-stone-500">3DS Status:</span>{' '}
                        <span className="font-bold">{testLog.threeDSStatus || 'PASSED'}</span>
                      </div>
                      <div>
                        <span className="text-stone-500">Fraud Risk Score:</span>{' '}
                        <span className="font-bold">{testLog.riskScore || 2} / 100</span>
                      </div>
                    </div>

                    {testLog.txnId && <p className="font-mono font-bold text-[11px]">Ref ID: {testLog.txnId}</p>}
                    
                    {testLog.success && (
                      <button
                        type="button"
                        onClick={() => setActiveAdminTab('orders')}
                        className="w-full py-2 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                      >
                        <span>View Confirmation Status in Orders & Invoices →</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: Live Webhook Dispatch Stream */}
            <div className="bg-stone-900 text-amber-100 p-6 rounded-2xl border border-stone-800 space-y-4 font-mono text-xs">
              <div className="flex justify-between items-center text-stone-300 border-b border-stone-800 pb-3">
                <div className="flex items-center gap-2">
                  <Server className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold font-sans">Live Webhook Event Dispatcher</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleSimulateCustomWebhook('payment_intent.succeeded')}
                  className="px-2.5 py-1 bg-amber-800 hover:bg-amber-700 text-white font-bold text-[10px] rounded-lg cursor-pointer transition-colors"
                >
                  + Simulate Event
                </button>
              </div>

              <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                {webhookLogs.length === 0 ? (
                  <p className="text-stone-500 text-center py-6">No webhooks recorded yet. Run a test payment to dispatch webhooks.</p>
                ) : (
                  webhookLogs.map((log) => (
                    <div
                      key={log.id}
                      onClick={() => setSelectedWebhookLog(log)}
                      className="p-3 bg-stone-950 hover:bg-stone-800/80 rounded-xl border border-stone-800 cursor-pointer transition-all space-y-1 text-[11px]"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-emerald-400">{log.eventType}</span>
                        <span className="text-[9px] bg-emerald-950 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800">
                          {log.statusCode} OK
                        </span>
                      </div>
                      <div className="flex justify-between text-stone-400 text-[10px]">
                        <span>Txn: {log.transactionId}</span>
                        <span>AED {log.amountAED}</span>
                      </div>
                      <p className="text-[9px] text-stone-500">{new Date(log.deliveredAt).toLocaleTimeString()}</p>
                    </div>
                  ))
                )}
              </div>

              {/* MySQL Table Schema Info */}
              <div className="border-t border-stone-800 pt-3 text-[10px] text-stone-400">
                <span className="font-bold text-amber-300">MySQL Table:</span> `payment_transactions` & `webhook_events` (ENGINE=InnoDB CHARSET=utf8mb4)
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3DS2 INTERACTIVE SMS OTP CHALLENGE MODAL */}
      {show3DSModal && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white max-w-md w-full rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6 font-sans">
            
            <div className="text-center space-y-2 border-b border-stone-100 pb-4">
              <div className="w-12 h-12 bg-amber-100 text-amber-900 rounded-2xl flex items-center justify-center mx-auto text-xl font-bold border border-amber-300 shadow-xs">
                🔒
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">Emirates NBD 3D Secure 2.0</h3>
              <p className="text-xs text-stone-500 font-medium">Visa Secure & Mastercard Identity Check Validation</p>
            </div>

            <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-stone-500">Merchant Name:</span>
                <span className="font-bold text-stone-900">{localConfig.stripe.merchantName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Amount:</span>
                <span className="font-extrabold text-amber-900 text-sm">AED {testAmountAED.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Card Number:</span>
                <span className="font-mono font-bold text-stone-800">•••• •••• •••• {testCardNumber.slice(-4)}</span>
              </div>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-bold text-stone-800 text-center">
                Enter 6-Digit One-Time Password (OTP) sent to +971 50 *** 8652
              </label>

              <div className="flex justify-center gap-2 font-mono">
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  className="w-48 text-center text-xl font-extrabold tracking-widest px-4 py-3 rounded-2xl border-2 border-amber-600 bg-amber-50/50 text-amber-950 focus:outline-hidden"
                  placeholder="123456"
                />
              </div>

              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setOtpInput('123456')}
                  className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer"
                >
                  Auto-Fill Test OTP (123456)
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => executePaymentAPI('challenge')}
                disabled={isVerifyingOTP}
                className="w-full py-3.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg transition-all cursor-pointer text-xs flex items-center justify-center gap-2"
              >
                {isVerifyingOTP ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4 text-emerald-300" />}
                <span>Authorize & Complete 3DS2 Payment</span>
              </button>

              <button
                type="button"
                onClick={() => setShow3DSModal(false)}
                className="w-full py-2.5 text-stone-500 hover:text-stone-800 font-bold text-xs cursor-pointer"
              >
                Cancel Transaction
              </button>
            </div>

            <div className="text-[10px] text-center text-stone-400 font-medium">
              🔒 256-Bit TLS Encrypted • Central Bank of UAE Regulated Payment Channel
            </div>

          </div>
        </div>
      )}

      {/* WEBHOOK JSON PAYLOAD INSPECTOR MODAL */}
      {selectedWebhookLog && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-stone-900 text-amber-100 max-w-xl w-full rounded-3xl p-6 shadow-2xl border border-stone-800 space-y-4 font-mono text-xs">
            <div className="flex justify-between items-center border-b border-stone-800 pb-3">
              <span className="font-bold text-emerald-400 font-sans text-sm">Webhook Payload Inspector</span>
              <button
                onClick={() => setSelectedWebhookLog(null)}
                className="text-stone-400 hover:text-white font-bold px-2 py-1 cursor-pointer"
              >
                ✕ Close
              </button>
            </div>

            <div className="space-y-1 text-[11px]">
              <p><span className="text-stone-500">Event ID:</span> {selectedWebhookLog.id}</p>
              <p><span className="text-stone-500">Event Type:</span> {selectedWebhookLog.eventType}</p>
              <p><span className="text-stone-500">Signature:</span> t=17708821,v1=9e88a318f76100...</p>
            </div>

            <pre className="p-4 bg-stone-950 rounded-2xl border border-stone-800 text-[10px] overflow-x-auto text-stone-300 max-h-72">
              {JSON.stringify(selectedWebhookLog.payload || selectedWebhookLog, null, 2)}
            </pre>

            <button
              onClick={() => setSelectedWebhookLog(null)}
              className="w-full py-2.5 bg-stone-800 hover:bg-stone-700 text-white font-bold rounded-xl text-xs cursor-pointer font-sans"
            >
              Close Inspector
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
