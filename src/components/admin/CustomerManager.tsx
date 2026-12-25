import React from 'react';
import { Users, Building2, ShieldCheck, DollarSign, Award } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { useStore } from '../../context/StoreContext';

export const CustomerManager: React.FC = () => {
  const { customers } = useAdmin();
  const { formatPrice } = useStore();

  return (
    <div className="space-y-6 font-sans">
      
      {/* HEADER */}
      <div className="bg-white p-6 rounded-3xl border border-stone-200 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="font-serif text-xl font-bold text-stone-900">Customer Management & Wholesale Tiering</h2>
          <p className="text-xs text-stone-500">Retail, Wholesale, VIP, and Corporate B2B customer credit limits & discounts</p>
        </div>
      </div>

      {/* CUSTOMERS TABLE */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-stone-100 border-b border-stone-200 text-stone-500 uppercase tracking-wider">
                <th className="p-3">Customer Name & Contact</th>
                <th className="p-3">Customer Group</th>
                <th className="p-3 text-center">Tier Discount</th>
                <th className="p-3 text-right">Credit Limit</th>
                <th className="p-3 text-right">Outstanding Balance</th>
                <th className="p-3 text-center">Total Orders</th>
                <th className="p-3 text-right">Total Lifetime Spent</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {customers.map((c) => (
                <tr key={c.id} className="hover:bg-stone-50/80">
                  <td className="p-3">
                    <p className="font-bold text-stone-900 text-xs">{c.name}</p>
                    <p className="text-[10px] text-stone-500">{c.email} • {c.phone}</p>
                  </td>

                  <td className="p-3">
                    <span
                      className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                        c.group === 'VIP'
                          ? 'bg-amber-100 text-amber-900 border border-amber-300'
                          : c.group === 'Wholesale'
                          ? 'bg-purple-100 text-purple-900 border border-purple-200'
                          : 'bg-stone-100 text-stone-800'
                      }`}
                    >
                      {c.group}
                    </span>
                  </td>

                  <td className="p-3 text-center font-bold text-emerald-700">{c.discountPercentage}% OFF</td>

                  <td className="p-3 text-right font-mono font-bold text-stone-800">
                    {c.creditLimitAED ? formatPrice(c.creditLimitAED) : 'N/A'}
                  </td>

                  <td className="p-3 text-right font-mono font-bold text-rose-600">
                    {c.outstandingBalanceAED ? formatPrice(c.outstandingBalanceAED) : 'AED 0'}
                  </td>

                  <td className="p-3 text-center font-bold text-stone-900">{c.totalOrders}</td>

                  <td className="p-3 text-right font-bold text-stone-900 text-sm">
                    {formatPrice(c.totalSpentAED)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
