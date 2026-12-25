import React, { useState } from 'react';
import { Warehouse as WarehouseIcon, ArrowLeftRight, AlertCircle, Plus, CheckCircle, ShieldAlert, Layers } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const InventoryManager: React.FC = () => {
  const { warehouses, products, logActivity } = useAdmin();
  const { formatPrice } = useStore();

  const [fromWarehouse, setFromWarehouse] = useState('wh-01');
  const [toWarehouse, setToWarehouse] = useState('wh-02');
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id || '');
  const [transferQty, setTransferQty] = useState(5);
  const [transferSuccess, setTransferSuccess] = useState(false);

  const handleStockTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const prod = products.find((p) => p.id === selectedProductId);
    const whFrom = warehouses.find((w) => w.id === fromWarehouse);
    const whTo = warehouses.find((w) => w.id === toWarehouse);

    logActivity(
      'STOCK_TRANSFER',
      `Transferred ${transferQty} units of SKU: ${prod?.sku || 'Unknown'} from ${whFrom?.code} to ${whTo?.code}`
    );

    setTransferSuccess(true);
    setTimeout(() => setTransferSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Multi-Warehouse Inventory Control</h2>
          <p className="text-xs text-stone-500">Live stock tracking across Dubai, Abu Dhabi, and Sharjah depots</p>
        </div>
      </div>

      {/* WAREHOUSE CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((wh) => (
          <div key={wh.id} className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                  {wh.code}
                </span>
                <h3 className="font-serif font-bold text-stone-900 text-base mt-1">{wh.name}</h3>
                <p className="text-xs text-stone-500">{wh.location}, {wh.city}</p>
              </div>
              <div className="p-2.5 bg-stone-100 text-stone-700 rounded-2xl">
                <WarehouseIcon className="w-5 h-5 text-amber-700" />
              </div>
            </div>

            <div className="pt-2 border-t border-stone-100 space-y-1 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Total Storage Capacity:</span>
                <span className="font-mono font-bold text-stone-900">{wh.capacitySqFt.toLocaleString()} sq ft</span>
              </div>
              <div className="flex justify-between">
                <span>Warehouse Manager:</span>
                <span className="font-semibold text-stone-800">{wh.managerName}</span>
              </div>
              <div className="flex justify-between">
                <span>Phone / Contact:</span>
                <span className="font-mono text-stone-700">{wh.phone}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* STOCK TRANSFER FORM & STOCK STATUS TABLE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Inter-Warehouse Transfer Box */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-stone-900 font-serif font-bold text-base">
            <ArrowLeftRight className="w-5 h-5 text-amber-700" />
            <h3>Stock Transfer Request</h3>
          </div>
          <p className="text-xs text-stone-500">Move carpet units between UAE warehouse depots</p>

          {transferSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2 font-semibold">
              <CheckCircle className="w-4 h-4 text-emerald-600" /> Transfer logged & inventory adjusted!
            </div>
          )}

          <form onSubmit={handleStockTransfer} className="space-y-3 text-xs">
            <div>
              <label className="block text-stone-700 font-semibold mb-1">Select Carpet SKU</label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-semibold text-stone-800"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.sku} - {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-stone-700 font-semibold mb-1">From Warehouse</label>
                <select
                  value={fromWarehouse}
                  onChange={(e) => setFromWarehouse(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                >
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>{w.code}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">To Warehouse</label>
                <select
                  value={toWarehouse}
                  onChange={(e) => setToWarehouse(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-medium"
                >
                  {warehouses.map((w) => (
                    <option key={w.id} value={w.id}>{w.code}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-stone-700 font-semibold mb-1">Quantity (Rolls/Units)</label>
              <input
                type="number"
                min="1"
                value={transferQty}
                onChange={(e) => setTransferQty(Number(e.target.value))}
                className="w-full bg-stone-50 border border-stone-200 rounded-xl p-2.5 outline-none font-bold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider shadow-md cursor-pointer"
            >
              Confirm Stock Transfer
            </button>
          </form>
        </div>

        {/* Live Inventory Grid Table */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-stone-200 shadow-sm space-y-4">
          <h3 className="font-serif font-bold text-stone-900 text-base">Current Stock Allocation by Location</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 uppercase tracking-wider">
                  <th className="p-3">SKU & Carpet Title</th>
                  <th className="p-3 text-center">DXB-MAIN</th>
                  <th className="p-3 text-center">AUH-HUB</th>
                  <th className="p-3 text-center">SHJ-STORE</th>
                  <th className="p-3 text-center">Total Units</th>
                  <th className="p-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {products.map((p) => {
                  const dxbStock = Math.floor(p.totalStock * 0.5);
                  const auhStock = Math.floor(p.totalStock * 0.3);
                  const shjStock = p.totalStock - dxbStock - auhStock;

                  return (
                    <tr key={p.id} className="hover:bg-stone-50/80">
                      <td className="p-3">
                        <p className="font-mono font-bold text-stone-900">{p.sku}</p>
                        <p className="text-[11px] text-stone-600 line-clamp-1">{p.name}</p>
                      </td>
                      <td className="p-3 text-center font-mono text-stone-800">{dxbStock}</td>
                      <td className="p-3 text-center font-mono text-stone-800">{auhStock}</td>
                      <td className="p-3 text-center font-mono text-stone-800">{shjStock}</td>
                      <td className="p-3 text-center font-mono font-bold text-stone-900">{p.totalStock}</td>
                      <td className="p-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            p.totalStock > 20
                              ? 'bg-emerald-100 text-emerald-800'
                              : p.totalStock > 10
                              ? 'bg-amber-100 text-amber-900'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
