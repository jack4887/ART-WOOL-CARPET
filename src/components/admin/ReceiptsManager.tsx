import React, { useState } from 'react';
import { FileCheck, Printer, Plus, Search, Trash2, Edit, CheckCircle, Clock, DollarSign, X, Shield, Download } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';
import { PaymentReceipt } from '../../types';

export const ReceiptsManager: React.FC = () => {
  const { receipts, addReceipt, updateReceipt, deleteReceipt, orders } = useAdmin();
  const { formatPrice } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedReceipt, setSelectedReceipt] = useState<PaymentReceipt | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Receipt Form State
  const [formData, setFormData] = useState({
    orderNumber: orders[0]?.orderNumber || 'AWC-2026-8801',
    customerName: 'Sheikh Khalid Al-Qasimi',
    customerEmail: 'khalid.qasimi@royalpalace.ae',
    customerPhone: '+971 50 112 3456',
    subtotalAED: 7800,
    paymentMethod: 'Credit Card' as PaymentReceipt['paymentMethod'],
    paymentStatus: 'Paid' as PaymentReceipt['paymentStatus'],
    notes: 'Official UAE Tax Receipt issued for living room Persian carpet order.',
    itemName: 'Royal Tabriz Silk & Wool Persian Carpet (8 x 10 ft)',
    itemQty: 1
  });

  const filteredReceipts = receipts.filter((r) => {
    const matchesSearch =
      r.receiptNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.orderNumber && r.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = filterStatus === 'All' || r.paymentStatus === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const handleCreateReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    const vat = Math.round(formData.subtotalAED * 0.05);
    const total = formData.subtotalAED + vat;

    const newRec: Partial<PaymentReceipt> = {
      orderNumber: formData.orderNumber,
      customerName: formData.customerName,
      customerEmail: formData.customerEmail,
      customerPhone: formData.customerPhone,
      subtotalAED: formData.subtotalAED,
      vatAED: vat,
      amountAED: total,
      paymentMethod: formData.paymentMethod,
      paymentStatus: formData.paymentStatus,
      notes: formData.notes,
      itemsSummary: [
        {
          name: formData.itemName,
          qty: Number(formData.itemQty),
          totalAED: formData.subtotalAED
        }
      ]
    };

    addReceipt(newRec);
    setIsCreateModalOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER BAR */}
      <div className="flex flex-wrap justify-between items-center gap-4 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 font-bold text-[10px] uppercase tracking-wider rounded-full mb-1">
            <FileCheck className="w-3.5 h-3.5 text-amber-700" /> Financial Audit & Tax Receipts
          </span>
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Payment Receipts & Tax Invoices Section
          </h2>
          <p className="text-xs text-stone-500 mt-0.5">
            Official UAE VAT 5% compliant receipt records, invoice PDF views, & manual payment logging.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-5 py-2.5 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-2xl shadow-md flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Issue New Tax Receipt
          </button>
        </div>
      </div>

      {/* SEARCH & FILTER CONTROLS */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-stone-50 p-4 rounded-2xl border border-stone-200">
        <div className="relative flex-1 max-w-xs">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search receipt #, order #, or customer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white border border-stone-200 rounded-xl text-xs outline-none focus:border-amber-500 font-medium text-stone-800"
          />
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-stone-500 font-medium">Status Filter:</span>
          {['All', 'Paid', 'Pending', 'Refunded'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                filterStatus === status
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* RECEIPTS TABLE */}
      <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-stone-100 font-bold text-stone-700 uppercase text-[10px] border-b border-stone-200">
              <tr>
                <th className="p-3.5">Receipt #</th>
                <th className="p-3.5">Order #</th>
                <th className="p-3.5">Customer Name</th>
                <th className="p-3.5">Payment Method</th>
                <th className="p-3.5">Issued Date</th>
                <th className="p-3.5 text-right">Subtotal</th>
                <th className="p-3.5 text-right">VAT (5%)</th>
                <th className="p-3.5 text-right">Total AED</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredReceipts.length === 0 ? (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-stone-400 italic">
                    No payment receipts match selected filters.
                  </td>
                </tr>
              ) : (
                filteredReceipts.map((rec) => (
                  <tr key={rec.id} className="hover:bg-amber-50/20 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-stone-900">
                      {rec.receiptNumber}
                    </td>
                    <td className="p-3.5 font-mono font-semibold text-amber-800">
                      {rec.orderNumber || 'N/A'}
                    </td>
                    <td className="p-3.5 font-semibold text-stone-900">
                      <div>{rec.customerName}</div>
                      <div className="text-[10px] text-stone-400">{rec.customerPhone}</div>
                    </td>
                    <td className="p-3.5 font-medium text-stone-700">
                      {rec.paymentMethod}
                    </td>
                    <td className="p-3.5 font-mono text-stone-500 text-[11px]">
                      {new Date(rec.issuedDate).toLocaleDateString()}
                    </td>
                    <td className="p-3.5 text-right font-medium text-stone-600">
                      {formatPrice(rec.subtotalAED)}
                    </td>
                    <td className="p-3.5 text-right font-medium text-stone-500">
                      {formatPrice(rec.vatAED)}
                    </td>
                    <td className="p-3.5 text-right font-bold text-stone-900 text-sm">
                      {formatPrice(rec.amountAED)}
                    </td>
                    <td className="p-3.5 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          rec.paymentStatus === 'Paid'
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            : rec.paymentStatus === 'Pending'
                            ? 'bg-amber-100 text-amber-900 border border-amber-300'
                            : 'bg-rose-100 text-rose-900 border border-rose-300'
                        }`}
                      >
                        {rec.paymentStatus === 'Paid' && <CheckCircle className="w-3 h-3 text-emerald-700" />}
                        {rec.paymentStatus === 'Pending' && <Clock className="w-3 h-3 text-amber-700" />}
                        {rec.paymentStatus}
                      </span>
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => setSelectedReceipt(rec)}
                          className="px-2.5 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold rounded-xl text-[10px] flex items-center gap-1 border border-stone-200 transition-colors cursor-pointer"
                          title="View & Print Official Receipt"
                        >
                          <Printer className="w-3.5 h-3.5 text-amber-700" /> Print Receipt
                        </button>

                        <button
                          onClick={() => deleteReceipt(rec.id)}
                          className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                          title="Delete Receipt"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW & PRINT RECEIPT TAX INVOICE MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-stone-200 shadow-2xl p-6 sm:p-8 space-y-6 relative font-sans text-stone-900 print:p-0 print:border-none print:shadow-none">
            
            {/* CLOSE & PRINT ACTION BUTTONS */}
            <div className="flex justify-between items-center border-b border-stone-200 pb-4 print:hidden">
              <span className="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-amber-700" /> Official Tax Invoice Receipt
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrint}
                  className="px-4 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                </button>
                <button
                  onClick={() => setSelectedReceipt(null)}
                  className="p-2 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* RECEIPT TAX INVOICE DOCUMENT CANVAS */}
            <div className="border border-stone-200 rounded-2xl p-6 sm:p-8 bg-stone-50/50 space-y-6">
              
              {/* COMPANY BRAND & TRN HEADER */}
              <div className="flex flex-wrap justify-between items-start gap-4 border-b border-stone-200 pb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-800 text-white font-serif font-bold flex items-center justify-center text-sm">
                      AW
                    </div>
                    <span className="font-serif text-xl font-bold text-stone-900 tracking-wide">
                      ART WOOL CARPET LLC
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-1 font-medium">
                    IT PLAZA first floor, shop F31 - Dubai Silicon Oasis - Dubai
                  </p>
                  <p className="text-xs text-stone-500 font-mono">
                    TRN: <strong className="text-stone-800">{selectedReceipt.trnNumber}</strong>
                  </p>
                  <p className="text-xs text-stone-500">Phone: 055 407 8652 | info@artwoolcarpet.ae</p>
                </div>

                <div className="text-right">
                  <span className="bg-amber-100 text-amber-900 font-bold text-xs px-3 py-1 rounded-full border border-amber-300 inline-block uppercase tracking-wider mb-2">
                    OFFICIAL TAX RECEIPT
                  </span>
                  <div className="font-mono text-sm font-bold text-stone-900">
                    {selectedReceipt.receiptNumber}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">
                    Order Ref: <strong className="text-stone-800">{selectedReceipt.orderNumber || 'Direct Sale'}</strong>
                  </div>
                  <div className="text-xs text-stone-400 font-mono mt-0.5">
                    Date: {new Date(selectedReceipt.issuedDate).toLocaleString()}
                  </div>
                </div>
              </div>

              {/* CUSTOMER BILL TO DETAILS */}
              <div className="bg-white p-4 rounded-xl border border-stone-200 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-stone-400 font-medium uppercase tracking-wider text-[10px] block mb-1">
                    Received From (Billed To):
                  </span>
                  <p className="font-bold text-stone-900 text-sm">{selectedReceipt.customerName}</p>
                  <p className="text-stone-600">{selectedReceipt.customerEmail}</p>
                  <p className="text-stone-600">{selectedReceipt.customerPhone}</p>
                </div>

                <div>
                  <span className="text-stone-400 font-medium uppercase tracking-wider text-[10px] block mb-1">
                    Payment Metadata:
                  </span>
                  <p className="font-medium text-stone-800">
                    Method: <strong className="font-bold">{selectedReceipt.paymentMethod}</strong>
                  </p>
                  <p className="font-medium text-stone-800">
                    Status:{' '}
                    <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      {selectedReceipt.paymentStatus}
                    </span>
                  </p>
                  <p className="text-stone-500 text-[11px] mt-1">Processed by: {selectedReceipt.receivedBy}</p>
                </div>
              </div>

              {/* ITEMIZED SUMMARY TABLE */}
              <div className="space-y-2">
                <span className="font-serif font-bold text-xs text-stone-900 uppercase tracking-wider">
                  Itemized Purchase Breakdown
                </span>
                <table className="w-full text-xs text-left border border-stone-200 rounded-xl overflow-hidden bg-white">
                  <thead className="bg-stone-100 font-bold text-stone-700 uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Item Description</th>
                      <th className="p-3 text-center">Qty</th>
                      <th className="p-3 text-right">Total Price (AED)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {selectedReceipt.itemsSummary.map((item, i) => (
                      <tr key={i}>
                        <td className="p-3 font-medium text-stone-900">{item.name}</td>
                        <td className="p-3 text-center font-semibold text-stone-700">{item.qty}</td>
                        <td className="p-3 text-right font-bold text-stone-900">{formatPrice(item.totalAED)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* FINANCIAL TOTALS BREAKDOWN */}
              <div className="flex justify-between items-end pt-4 border-t border-stone-200">
                <div className="space-y-1 text-xs">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg text-[11px] font-bold">
                    <Shield className="w-3.5 h-3.5 text-emerald-600" />
                    <span>PAID & VERIFIED (VAT 5% INCLUDED)</span>
                  </div>
                  {selectedReceipt.notes && (
                    <p className="text-[11px] text-stone-500 italic max-w-xs">{selectedReceipt.notes}</p>
                  )}
                </div>

                <div className="space-y-1.5 text-right text-xs">
                  <div className="flex justify-between gap-8 text-stone-600">
                    <span>Subtotal:</span>
                    <span className="font-semibold">{formatPrice(selectedReceipt.subtotalAED)}</span>
                  </div>
                  <div className="flex justify-between gap-8 text-stone-600">
                    <span>UAE Tax VAT (5%):</span>
                    <span className="font-semibold">{formatPrice(selectedReceipt.vatAED)}</span>
                  </div>
                  <div className="flex justify-between gap-8 text-base font-bold text-stone-900 pt-2 border-t border-stone-300">
                    <span>Total Amount Paid:</span>
                    <span className="font-serif text-amber-900">{formatPrice(selectedReceipt.amountAED)}</span>
                  </div>
                </div>
              </div>

              {/* FOOTER STAMP & AUTHORIZATION */}
              <div className="pt-6 border-t border-stone-200 flex justify-between items-center text-[10px] text-stone-500">
                <p>Computer generated tax receipt issued under UAE Federal Tax Authority (FTA) regulations.</p>
                <div className="text-right">
                  <div className="font-bold text-stone-800 uppercase tracking-wider">Art Wool Carpet Accounts</div>
                  <div className="italic text-stone-400">Digitally Verified Stamp</div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ISSUE NEW RECEIPT FORM MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 bg-stone-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full border border-stone-200 shadow-2xl p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <h3 className="font-serif font-bold text-lg text-stone-900">Issue Manual Tax Receipt</h3>
              <button
                onClick={() => setIsCreateModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReceipt} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-600 font-semibold mb-1">Order Ref #</label>
                <input
                  type="text"
                  required
                  value={formData.orderNumber}
                  onChange={(e) => setFormData({ ...formData, orderNumber: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Customer Name</label>
                  <input
                    type="text"
                    required
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Customer Phone</label>
                  <input
                    type="text"
                    required
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Item Description</label>
                <input
                  type="text"
                  required
                  value={formData.itemName}
                  onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Subtotal (AED)</label>
                  <input
                    type="number"
                    required
                    value={formData.subtotalAED}
                    onChange={(e) => setFormData({ ...formData, subtotalAED: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Payment Method</label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-medium outline-none"
                  >
                    <option value="Credit Card">Credit Card</option>
                    <option value="Apple Pay">Apple Pay</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Payment Status</label>
                  <select
                    value={formData.paymentStatus}
                    onChange={(e) => setFormData({ ...formData, paymentStatus: e.target.value as any })}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 font-bold outline-none"
                  >
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Refunded">Refunded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-600 font-semibold mb-1">Internal Notes</label>
                <input
                  type="text"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2 outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 bg-stone-100 text-stone-700 font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 hover:bg-amber-600 text-white font-bold rounded-xl shadow-sm"
                >
                  Generate Receipt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
