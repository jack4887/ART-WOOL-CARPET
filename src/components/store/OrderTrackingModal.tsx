import React, { useState } from 'react';
import { X, Search, Truck, CheckCircle2, Clock, Package, MapPin } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { INITIAL_ORDERS } from '../../data/mockData';
import { Order } from '../../types';

export const OrderTrackingModal: React.FC = () => {
  const { isTrackingModalOpen, setIsTrackingModalOpen, ordersList, formatPrice } = useStore();
  const [trackingInput, setTrackingInput] = useState('AWC-2026-8801');
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(INITIAL_ORDERS[0]);

  if (!isTrackingModalOpen) return null;

  const handleSearchOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const all = [...ordersList, ...INITIAL_ORDERS];
    const found = all.find(
      (o) =>
        o.orderNumber.toLowerCase() === trackingInput.trim().toLowerCase() ||
        o.trackingNumber.toLowerCase() === trackingInput.trim().toLowerCase()
    );
    setSearchedOrder(found || null);
  };

  const statusTimelineSteps: Order['orderStatus'][] = [
    'Order Received',
    'Confirmed',
    'Processing',
    'Packed',
    'Dispatched',
    'Out for Delivery',
    'Delivered'
  ];

  const getStepIndex = (status: Order['orderStatus']) => {
    return statusTimelineSteps.indexOf(status);
  };

  const currentStepIdx = searchedOrder ? getStepIndex(searchedOrder.orderStatus) : -1;

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-4 font-sans animate-fadeIn">
      <div className="bg-white rounded-3xl border border-stone-200 w-full max-w-xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        
        {/* HEADER */}
        <div className="px-6 py-4 bg-stone-900 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Live Order Tracking</h2>
              <p className="text-xs text-stone-400">Track carpet delivery status and courier updates</p>
            </div>
          </div>
          <button
            onClick={() => setIsTrackingModalOpen(false)}
            className="p-2 text-stone-400 hover:text-white rounded-full bg-stone-800 hover:bg-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SEARCH BAR */}
        <div className="p-6 overflow-y-auto space-y-6">
          <form onSubmit={handleSearchOrder} className="flex gap-2">
            <div className="flex-1 flex items-center bg-stone-100 border border-stone-200 rounded-xl px-3 py-2 text-xs">
              <Search className="w-4 h-4 text-stone-400 me-2" />
              <input
                type="text"
                placeholder="Enter Order Number or Tracking ID (e.g. AWC-2026-8801)"
                value={trackingInput}
                onChange={(e) => setTrackingInput(e.target.value)}
                className="w-full bg-transparent font-mono outline-none text-stone-900 font-bold"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-xl"
            >
              Track
            </button>
          </form>

          {/* RESULTS */}
          {searchedOrder ? (
            <div className="space-y-6">
              
              <div className="bg-stone-50 border border-stone-200 p-4 rounded-2xl text-xs space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-mono font-bold text-amber-900 text-sm">{searchedOrder.orderNumber}</span>
                  <span className="bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full font-bold">
                    {searchedOrder.orderStatus}
                  </span>
                </div>
                <p className="text-stone-600">Client: <strong className="text-stone-900">{searchedOrder.customerName}</strong></p>
                <p className="text-stone-600">Tracking Code: <strong className="font-mono text-stone-900">{searchedOrder.trackingNumber}</strong></p>
                <p className="text-stone-600">Total: <strong className="text-stone-900">{formatPrice(searchedOrder.totalAED)}</strong></p>
              </div>

              {/* PROGRESS TIMELINE */}
              <div className="space-y-3">
                <p className="text-xs font-bold text-stone-900 uppercase tracking-wider">Order Progress Timeline</p>
                
                <div className="relative pl-6 space-y-4 border-l-2 border-stone-200">
                  {statusTimelineSteps.map((step, idx) => {
                    const isDone = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;

                    return (
                      <div key={step} className="relative flex items-center justify-between text-xs">
                        {/* Circle bullet */}
                        <div
                          className={`absolute -left-[31px] w-4 h-4 rounded-full border-2 ${
                            isDone
                              ? 'bg-amber-600 border-amber-600 text-white'
                              : 'bg-white border-stone-300'
                          }`}
                        />

                        <span className={`font-semibold ${isCurrent ? 'text-amber-800 font-bold text-sm' : isDone ? 'text-stone-900' : 'text-stone-400'}`}>
                          {step}
                        </span>

                        {isCurrent && (
                          <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold animate-pulse">
                            Current Stage
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center py-8 text-stone-400 text-xs">
              No order found matching "{trackingInput}". Try searching "AWC-2026-8801".
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
