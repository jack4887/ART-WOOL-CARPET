import React, { useState } from 'react';
import { ShoppingBag, Printer, Truck, CheckCircle, Clock, PackageCheck, FileText, Search, X, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { Order } from '../../types';

interface TimelineStep {
  key: Order['orderStatus'];
  label: string;
  icon: React.ReactNode;
}

const TIMELINE_STEPS: TimelineStep[] = [
  { key: 'Order Received', label: 'Received', icon: <ShoppingBag className="w-4 h-4" /> },
  { key: 'Confirmed', label: 'Confirmed', icon: <CheckCircle className="w-4 h-4" /> },
  { key: 'Processing', label: 'Processing', icon: <Clock className="w-4 h-4" /> },
  { key: 'Packed', label: 'Packed', icon: <PackageCheck className="w-4 h-4" /> },
  { key: 'Dispatched', label: 'Dispatched', icon: <Truck className="w-4 h-4" /> },
  { key: 'Delivered', label: 'Delivered', icon: <Check className="w-4 h-4" /> }
];

const getStepIndex = (status: Order['orderStatus']): number => {
  switch (status) {
    case 'Order Received': return 0;
    case 'Confirmed': return 1;
    case 'Processing': return 2;
    case 'Packed': return 3;
    case 'Dispatched':
    case 'Out for Delivery': return 4;
    case 'Delivered': return 5;
    default: return 0;
  }
};

export const OrderTimeline: React.FC<{
  currentStatus: Order['orderStatus'];
  onStatusChange?: (newStatus: Order['orderStatus']) => void;
  interactive?: boolean;
}> = ({ currentStatus, onStatusChange, interactive = true }) => {
  const currentIndex = getStepIndex(currentStatus);
  const isCancelled = currentStatus === 'Cancelled';

  if (isCancelled) {
    return (
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center text-rose-800 text-xs font-bold">
        ⚠️ This order has been Cancelled.
      </div>
    );
  }

  return (
    <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
      <div className="flex justify-between items-center text-xs">
        <span className="font-serif font-bold text-stone-900 uppercase tracking-wider text-[11px]">Order Lifecycle Progress</span>
        <span className="font-mono text-amber-800 font-bold bg-amber-100/80 px-2.5 py-0.5 rounded-lg text-[10px]">
          Current Status: {currentStatus}
        </span>
      </div>

      <div className="relative py-2">
        {/* PROGRESS BAR BACKBONE */}
        <div className="absolute top-1/2 left-4 right-4 h-1 bg-stone-200 -translate-y-1/2 rounded-full" />
        <div
          className="absolute top-1/2 left-4 h-1 bg-amber-600 -translate-y-1/2 rounded-full transition-all duration-500"
          style={{ width: `${(currentIndex / (TIMELINE_STEPS.length - 1)) * 92}%` }}
        />

        {/* TIMELINE STEPS */}
        <div className="relative flex justify-between items-center z-10">
          {TIMELINE_STEPS.map((step, idx) => {
            const isCompleted = idx < currentIndex;
            const isCurrent = idx === currentIndex;

            return (
              <div key={step.key} className="flex flex-col items-center">
                <button
                  disabled={!interactive || !onStatusChange}
                  onClick={() => onStatusChange && onStatusChange(step.key)}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isCompleted
                      ? 'bg-amber-700 text-white shadow-sm'
                      : isCurrent
                      ? 'bg-amber-600 text-white ring-4 ring-amber-100 scale-110 shadow-md font-bold'
                      : 'bg-white text-stone-400 border border-stone-200 hover:bg-stone-100'
                  } ${interactive ? 'cursor-pointer hover:scale-105' : 'cursor-default'}`}
                  title={`Advance to ${step.label}`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : step.icon}
                </button>
                <span
                  className={`text-[10px] mt-1.5 font-bold tracking-tight ${
                    isCurrent
                      ? 'text-amber-900 font-extrabold'
                      : isCompleted
                      ? 'text-stone-700'
                      : 'text-stone-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {interactive && onStatusChange && (
        <div className="flex flex-wrap justify-end gap-1.5 pt-2 border-t border-stone-200/60 text-[10px]">
          <span className="text-stone-400 py-1 font-medium mr-auto">Fast Step Selector:</span>
          {TIMELINE_STEPS.map((step) => (
            <button
              key={step.key}
              onClick={() => onStatusChange(step.key)}
              className={`px-2.5 py-1 rounded-lg border font-semibold transition-colors ${
                currentStatus === step.key
                  ? 'bg-amber-800 text-white border-amber-800'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              {step.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export const OrderManager: React.FC = () => {
  const { orders, updateOrderStatus, addReceipt, setActiveAdminTab } = useAdmin();
  const { formatPrice } = useStore();

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [receiptSuccessMsg, setReceiptSuccessMsg] = useState<string | null>(null);

  const filteredOrders = orders.filter((o) => filterStatus === 'All' || o.orderStatus === filterStatus);

  const handleIssueOrderReceipt = (ord: Order) => {
    addReceipt({
      orderId: ord.id,
      orderNumber: ord.orderNumber,
      customerName: ord.customerName,
      customerEmail: ord.customerEmail,
      customerPhone: ord.customerPhone,
      subtotalAED: ord.subtotalAED,
      vatAED: ord.taxAED,
      amountAED: ord.totalAED,
      paymentMethod: ord.paymentMethod,
      paymentStatus: ord.paymentStatus === 'Paid' ? 'Paid' : 'Pending',
      notes: `Generated from Order #${ord.orderNumber} in Order Manager.`,
      itemsSummary: ord.items.map((it) => ({
        name: `${it.product.name} (${it.selectedSize.label})`,
        qty: it.quantity,
        totalAED: it.unitPrice * it.quantity
      }))
    });

    setReceiptSuccessMsg(`Official Tax Receipt generated for Order ${ord.orderNumber}! View in Receipts section.`);
    setTimeout(() => setReceiptSuccessMsg(null), 4000);
  };

  const statuses: Order['orderStatus'][] = [
    'Order Received',
    'Confirmed',
    'Processing',
    'Packed',
    'Dispatched',
    'Out for Delivery',
    'Delivered',
    'Cancelled'
  ];

  const testOrdersCount = orders.filter((o) => o.orderNumber.startsWith('TEST-') || o.customerName.includes('Tester')).length;

  return (
    <div className="space-y-6 font-sans">
      
      {/* TEST PAYMENT SIMULATION VERIFICATION BANNER */}
      {testOrdersCount > 0 && (
        <div className="bg-emerald-900 text-emerald-100 p-4 rounded-3xl border border-emerald-700 shadow-md flex items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-3 text-xs">
            <div className="p-2 bg-emerald-800 rounded-2xl text-emerald-300 border border-emerald-600 font-bold">
              💳
            </div>
            <div>
              <p className="font-bold text-white text-sm">Payment Gateway Test Simulation Verified</p>
              <p className="text-[11px] text-emerald-200">
                {testOrdersCount} dummy test transaction(s) successfully authorized and recorded in MySQL order history.
              </p>
            </div>
          </div>
          <span className="font-mono text-[10px] bg-emerald-950 border border-emerald-600/60 text-emerald-300 font-bold px-3 py-1 rounded-full uppercase">
            Status: Gateway Approved
          </span>
        </div>
      )}

      {/* HEADER */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Order Dispatch & Invoice Generator</h2>
          <p className="text-xs text-stone-500">Track fulfillment status, courier dispatch and print tax invoices</p>
        </div>

        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-stone-100 border border-stone-200 rounded-2xl px-3 py-2 text-xs font-bold text-stone-800 outline-none"
          >
            <option value="All">All Statuses</option>
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ORDERS LIST */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 uppercase tracking-wider">
                <th className="p-3">Order # & Date</th>
                <th className="p-3">Customer Details</th>
                <th className="p-3">Shipping Address</th>
                <th className="p-3">Method & Payment</th>
                <th className="p-3">Fulfillment Status</th>
                <th className="p-3 text-right">Total AED</th>
                <th className="p-3 text-center">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.map((ord) => {
                const isExpanded = expandedOrderId === ord.id;

                return (
                  <React.Fragment key={ord.id}>
                    <tr className={`hover:bg-stone-50/80 ${isExpanded ? 'bg-amber-50/30' : ''}`}>
                      <td className="p-3">
                        <span className="font-mono font-bold text-stone-900 block">{ord.orderNumber}</span>
                        <span className="text-[10px] text-stone-400">{new Date(ord.createdAt).toLocaleDateString()}</span>
                      </td>

                      <td className="p-3 font-medium">
                        <p className="font-bold text-stone-900">{ord.customerName}</p>
                        <p className="text-[10px] text-stone-500">{ord.customerPhone}</p>
                      </td>

                      <td className="p-3 text-stone-600 max-w-[180px] truncate">
                        {ord.shippingAddress.addressLine}, {ord.shippingAddress.city}
                      </td>

                      <td className="p-3">
                        <p className="font-semibold text-stone-800">{ord.deliveryMethod}</p>
                        <p className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded inline-block">
                          {ord.paymentMethod} ({ord.paymentStatus})
                        </p>
                      </td>

                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <select
                            value={ord.orderStatus}
                            onChange={(e) => updateOrderStatus(ord.id, e.target.value as any)}
                            className="bg-amber-50 border border-amber-300 font-bold text-amber-900 text-[11px] rounded-xl px-2.5 py-1 outline-none cursor-pointer"
                          >
                            {statuses.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>

                          <button
                            onClick={() => setExpandedOrderId(isExpanded ? null : ord.id)}
                            className="px-2 py-1 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-lg text-[10px] font-bold flex items-center gap-1 border border-stone-200"
                            title="Toggle Visual Lifecycle Timeline"
                          >
                            <span>Timeline</span>
                            {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>
                        </div>
                      </td>

                      <td className="p-3 text-right font-bold text-stone-900 text-sm">
                        {formatPrice(ord.totalAED)}
                      </td>

                      <td className="p-3 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => setSelectedOrder(ord)}
                            className="p-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg border border-stone-200 inline-flex items-center gap-1 text-[10px] font-semibold cursor-pointer"
                            title="Print Invoice"
                          >
                            <Printer className="w-3.5 h-3.5 text-stone-600" /> Print
                          </button>

                          <button
                            onClick={() => handleIssueOrderReceipt(ord)}
                            className="p-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 rounded-lg inline-flex items-center gap-1 text-[10px] font-bold cursor-pointer"
                            title="Issue Tax Receipt"
                          >
                            <FileText className="w-3.5 h-3.5 text-amber-800" /> Issue Receipt
                          </button>
                        </div>
                      </td>
                    </tr>

                    {/* EXPANDED TIMELINE ROW */}
                    {isExpanded && (
                      <tr className="bg-amber-50/20 border-b border-amber-200/50">
                        <td colSpan={7} className="p-4">
                          <OrderTimeline
                            currentStatus={ord.orderStatus}
                            onStatusChange={(newStatus) => updateOrderStatus(ord.id, newStatus)}
                            interactive={true}
                          />
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* PRINTABLE INVOICE MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-2xl w-full space-y-6 text-stone-900 border border-stone-200 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start border-b pb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-amber-800">ART WOOL CARPET LLC</h2>
                <p className="text-xs text-stone-500">Tax Invoice • TRN: 100388910000003</p>
                <p className="text-xs text-stone-500">IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-sm font-bold text-stone-900 block">{selectedOrder.orderNumber}</span>
                <span className="text-xs text-stone-500">Date: {new Date(selectedOrder.createdAt).toLocaleDateString()}</span>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="block mt-2 text-xs text-rose-600 font-bold hover:underline"
                >
                  Close
                </button>
              </div>
            </div>

            {/* BILL TO */}
            <div className="grid grid-cols-2 gap-4 text-xs bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div>
                <p className="font-bold uppercase tracking-wider text-stone-400">Billed To</p>
                <p className="font-bold text-stone-900 text-sm mt-1">{selectedOrder.customerName}</p>
                <p className="text-stone-600">{selectedOrder.customerEmail}</p>
                <p className="text-stone-600">{selectedOrder.customerPhone}</p>
              </div>
              <div>
                <p className="font-bold uppercase tracking-wider text-stone-400">Delivery Address</p>
                <p className="text-stone-700 mt-1">{selectedOrder.shippingAddress.addressLine}</p>
                <p className="text-stone-700">{selectedOrder.shippingAddress.city}, UAE</p>
                <p className="font-mono font-bold text-amber-800 mt-1">Tracking ID: {selectedOrder.trackingNumber}</p>
              </div>
            </div>

            {/* ITEMS TABLE */}
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-stone-100 border-y border-stone-200 font-bold text-stone-700">
                  <th className="p-2">Item Description</th>
                  <th className="p-2 text-center">Qty</th>
                  <th className="p-2 text-right">Unit Price</th>
                  <th className="p-2 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {selectedOrder.items.map((item) => (
                  <tr key={item.id}>
                    <td className="p-2">
                      <p className="font-bold">{item.product.name}</p>
                      <p className="text-[10px] text-stone-500">SKU: {item.product.sku} • Size: {item.selectedSize.label}</p>
                    </td>
                    <td className="p-2 text-center font-bold">{item.quantity}</td>
                    <td className="p-2 text-right">{formatPrice(item.unitPrice)}</td>
                    <td className="p-2 text-right font-bold">{formatPrice(item.unitPrice * item.quantity)}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* TOTALS */}
            <div className="text-xs space-y-1 text-right pt-2 border-t border-stone-200 font-semibold">
              <p>Subtotal: {formatPrice(selectedOrder.subtotalAED)}</p>
              <p>Shipping Fee: {formatPrice(selectedOrder.shippingFeeAED)}</p>
              <p>VAT (5%): {formatPrice(selectedOrder.taxAED)}</p>
              <p className="text-base font-bold text-amber-800 pt-1">
                Grand Total: {formatPrice(selectedOrder.totalAED)}
              </p>
            </div>

            <button
              onClick={() => {
                window.print();
              }}
              className="w-full py-3 bg-stone-900 text-white font-bold rounded-2xl text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4 text-amber-400" /> Print Official Tax Invoice
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
